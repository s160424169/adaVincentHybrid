import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Produk } from '../services/produk';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { API_URL } from '../services/api';

@Component({
  selector: 'app-produkform',
  templateUrl: './produkform.page.html',
  styleUrls: ['./produkform.page.scss'],
  standalone: false,
})
export class ProdukformPage implements OnInit {
  edit: boolean = false;
  id: number = 0;
  submitted: boolean = false;
  isSaving: boolean = false;
  pesanError: string = '';
  tampilAlertHapus: boolean = false;
  alertHapusButtons = [
    { text: 'Batal', role: 'cancel' },
    { text: 'Hapus', role: 'confirm' }
  ];

  disentuh: { [kolom: string]: boolean } = {};

  produk: any = this.produkKosong();

  kategoriPilihan: string = '';
  kategoriLainnya: string = '';
  kategori: string[] = ["Makanan", "Minuman", "Snack"]

  base64: any
  isCamera: boolean = false;

  new_url: string = ''
  new_name: string = ""

  constructor(private produkservice: Produk, private route: ActivatedRoute, private router: Router, private cdr: ChangeDetectorRef) { }

  produkKosong() {
    return {
      nama: '',
      hargaBeli: null,
      hargaJual: null,
      stok: null,
      kategori: '',
      gambar: ''
    };
  }

  sentuh(kolom: string) {
    this.disentuh[kolom] = true;
  }

  onKategoriSelectChange() {
    this.sentuh('kategori');
    if (this.kategoriPilihan !== 'Lainnya') {
      this.kategoriLainnya = '';
      this.produk.kategori = this.kategoriPilihan;
    } else {
      this.produk.kategori = this.kategoriLainnya;
    }
  }

  onKategoriLainnyaInput() {
    if (this.kategoriPilihan === 'Lainnya') {
      this.produk.kategori = this.kategoriLainnya;
    }
  }

  kolomTidakValid(kolom: string): boolean {
    const p = this.produk;

    if (kolom === 'nama') {
      const nama = (p.nama ?? '').toString().trim();
      return nama === '' || /^\d+$/.test(nama);
    }
    if (kolom === 'hargaBeli') {
      return p.hargaBeli === null || p.hargaBeli === '' || Number(p.hargaBeli) < 1;
    }
    if (kolom === 'hargaJual') {
      return p.hargaJual === null || p.hargaJual === '' || Number(p.hargaJual) < 1;
    }
    if (kolom === 'stok') {
      return p.stok === null || p.stok === '' || Number(p.stok) < 0;
    }
    if (kolom === 'kategori') {
      const kategori = (p.kategori ?? '').toString().trim();
      return kategori === '' || /\d/.test(kategori);
    }

    return false;
  }

  isSalah(kolom: string): boolean {
    return this.kolomTidakValid(kolom) && (this.disentuh[kolom] || this.submitted);
  }

  formValid(): boolean {
    if (this.kolomTidakValid('nama')) return false;
    if (this.kolomTidakValid('hargaBeli')) return false;
    if (this.kolomTidakValid('hargaJual')) return false;
    if (this.kolomTidakValid('stok')) return false;
    if (this.kolomTidakValid('kategori')) return false;
    return true;
  }

  isiFormUntukEdit(id: number) {
    this.produkservice.produkDetail(id).subscribe({
      next: (dataProduk) => {
        this.produk = {
          nama: dataProduk.nama,
          hargaBeli: dataProduk.hargaBeli,
          hargaJual: dataProduk.hargaJual,
          stok: dataProduk.stok,
          kategori: dataProduk.kategori,
          gambar: dataProduk.gambar
        };

        if (this.kategori.includes(dataProduk.kategori)) {
          this.kategoriPilihan = dataProduk.kategori;
          this.kategoriLainnya = '';
        } else {
          this.kategoriPilihan = 'Lainnya';
          this.kategoriLainnya = dataProduk.kategori;
        }
        this.cdr.markForCheck();
      },
      error: () => {
        this.pesanError = 'Gagal memuat data produk.';
        this.cdr.markForCheck();
      }
    });
  }

  resetForm() {
    this.produk = this.produkKosong();
    this.kategoriLainnya = ''
    this.kategoriPilihan = ''
    this.disentuh = {};
    this.submitted = false;
    this.base64 = null;
    this.isCamera = false;
  }

  simpanProduk() {
    this.submitted = true;

    if (!this.formValid()) {
      return;
    }
    if (this.isCamera && this.base64) {
      this.isSaving = true;
      this.pesanError = '';

      this.new_name = this.produk.nama.toString().trim().replace(/[^a-zA-Z0-9_-]/g, '_') + '_' + Date.now();
      this.new_url = API_URL + 'images_produk/' + this.new_name + '.png';

      this.produkservice.uploadImage(this.new_name, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.produk.gambar = this.new_url;
            this.kirimProduk();
          } else {
            this.isSaving = false;
            this.pesanError = response.message || 'Gagal mengunggah gambar.';
            this.cdr.markForCheck();
          }
        },
        error: () => {
          this.isSaving = false;
          this.pesanError = 'Tidak dapat mengunggah foto. Periksa koneksi internet lalu coba lagi.';
          this.cdr.markForCheck();
        }
      });
      return
    }
    this.kirimProduk();
  }

  kirimProduk() {
    const val = this.produk;
    this.isSaving = true;
    this.pesanError = '';

    const permintaan = (this.edit && this.id !== 0)
      ? this.produkservice.editProduk(this.id, val.nama, Number(val.hargaBeli), Number(val.hargaJual), Number(val.stok), val.kategori, val.gambar)
      : this.produkservice.tambahProduk(val.nama, Number(val.hargaBeli), Number(val.hargaJual), Number(val.stok), val.kategori, val.gambar);

    permintaan.subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.result === 'success') {
          this.resetForm();
          this.router.navigate(['/produk']);
        } else {
          this.pesanError = res.message || 'Gagal menyimpan produk.';
        }
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        this.isSaving = false;
        this.pesanError = error.status === 404
          ? 'Endpoint penyimpanan produk tidak ditemukan di server (404).'
          : 'Tidak dapat terhubung ke server. Periksa koneksi internet.';
        this.cdr.markForCheck();
      }
    });
  }

  onHapusDismiss(event: any) {
    this.tampilAlertHapus = false;
    if (event.detail.role !== 'confirm') {
      return;
    }
    this.isSaving = true;
    this.produkservice.hapusProduk(this.id).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.result === 'success') {
          this.router.navigate(['/produk']);
        } else {
          this.pesanError = res.message || 'Gagal menghapus produk.';
        }
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        this.isSaving = false;
        this.pesanError = error.status === 404
          ? 'Endpoint penghapusan produk tidak ditemukan di server (404).'
          : 'Tidak dapat terhubung ke server. Periksa koneksi internet.';
        this.cdr.markForCheck();
      }
    });
  }

  async captureImage() {
    this.pesanError = '';
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });
      if (image.base64String) {
        const base64Image = 'data:image/png;base64,' + image.base64String;
        this.base64 = base64Image;
        this.isCamera = true;
        this.cdr.markForCheck()
      }
    } catch (error: any) {
      const pesan = (error?.message || '').toLowerCase();
      if (pesan.includes('cancel')) {
        return;
      }
      this.isCamera = false;
      this.pesanError = (pesan.includes('denied') || pesan.includes('permission'))
        ? 'Izin akses kamera ditolak. Aktifkan izin kamera di pengaturan perangkat atau gunakan URL gambar.'
        : 'Kamera tidak dapat digunakan di perangkat ini. Gunakan URL gambar.';
      this.cdr.markForCheck();
    }


  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.id = Number(params['id']);
        this.edit = true;
        this.isiFormUntukEdit(this.id);
      } else {
        this.edit = false;
        this.id = 0;
        this.resetForm();
      }
    });
  }
}