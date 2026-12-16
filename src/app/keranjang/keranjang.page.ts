import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Keranjang } from '../services/keranjang';
import { Transaksi } from '../services/transaksi';

interface ItemKeranjang {
  produkId: number;
  nama: string;
  gambar: string;
  hargaJual: number;
  stok: number;
  qty: number;
  dipilih: boolean;
}

@Component({
  selector: 'app-keranjang',
  templateUrl: './keranjang.page.html',
  styleUrls: ['./keranjang.page.scss'],
  standalone: false,
})
export class KeranjangPage implements OnInit {
  bumpId: any = null;
  namaPelanggan: string = '';
  telepon: string = '';
  isSaving: boolean = false;
  pesanError: string = '';

  constructor(public keranjang: Keranjang, private transaksi: Transaksi, private router: Router, private cdr: ChangeDetectorRef) { }
    
  ngOnInit() {
  }

  ubahPilihan(item: ItemKeranjang, nilai: boolean) {
    item.dipilih = nilai;
    this.keranjang.simpanLocalStorage();
  }

  tambah(item: ItemKeranjang) {
    this.keranjang.tambahQty(item);
    this.mainkanBump(item.produkId);
  }

  kurang(item: ItemKeranjang) {
    this.keranjang.kurangQty(item);
    this.mainkanBump(item.produkId);
  }

  mainkanBump(id: number) {
    this.bumpId = id;
    setTimeout(() => {
      this.bumpId = null;
      this.cdr.markForCheck();
    }, 200);
  }

  hapus(item: ItemKeranjang, slidingItem: any) {
    this.keranjang.hapus(item.produkId);
    slidingItem.close();
  }

  konfirmasi() {
    const dipilih = this.keranjang.items.filter(i => i.dipilih);
    if (dipilih.length === 0) {
      return;
    }

    this.isSaving = true;
    this.pesanError = '';

    this.transaksi.konfirmasi(dipilih, this.namaPelanggan, this.telepon).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.result === 'success') {
          this.keranjang.hapusDipilih();
          this.namaPelanggan = '';
          this.telepon = '';
          this.cdr.markForCheck();
          this.router.navigateByUrl('/transaksi');
        } else {
          this.pesanError = res.message || 'Transaksi gagal diproses.';
          this.cdr.markForCheck();
        }
      },
      error: () => {
        this.isSaving = false;
        this.pesanError = 'Tidak dapat terhubung ke server. Periksa koneksi internet lalu coba lagi.';
        this.cdr.markForCheck();
      }
    });
  }

}
