import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ViewWillEnter } from '@ionic/angular';
import { Produk } from '../services/produk';
import { Keranjang } from '../services/keranjang';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit, ViewWillEnter {
  items: any[] = [];
  kataKunciCari: string = '';
  kolom: number = 1;
  notifikasi: string = '';
  tampilNotif: boolean = false;
  isLoading: boolean = false;
  pesanError: string = '';

  constructor(private produkservice: Produk, public keranjangService: Keranjang, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.muatProduk();
  }

  muatProduk() {
    this.isLoading = true;
    this.pesanError = '';
    this.produkservice.produkList().subscribe({
      next: (data) => {
        this.items = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.isLoading = false;
        this.pesanError = 'Gagal memuat produk. Periksa koneksi internet lalu coba lagi.';
        this.cdr.markForCheck();
      }
    });
  }

  setKolom(jumlah: number) {
    this.kolom = jumlah;
  }

  // Getter memfilter array secara otomatis (real-time filtering)
  get filteredItems() {
    if (!this.kataKunciCari) {
      return this.items;
    }
    return this.items.filter(barang =>
      barang.nama.toLowerCase().includes(this.kataKunciCari.toLowerCase()) ||
      barang.kategori.toLowerCase().includes(this.kataKunciCari.toLowerCase())
    );
  }

  jumlahDiKeranjang(barang: any): number {
    const ada = this.keranjangService.items.find((i: any) => i.produkId === barang.produkId);
    return ada ? ada.qty : 0;
  }

  sisaStok(barang: any): number {
    return barang.stok - this.jumlahDiKeranjang(barang);
  }

  tambahKeKeranjang(barang: any) {
    if (this.sisaStok(barang) > 0) {
      this.keranjangService.tambahkan(barang);
      this.notifikasi = barang.nama + ' ditambahkan ke keranjang';
      this.tampilNotif = true;
      setTimeout(() => {
        this.tampilNotif = false;
        this.cdr.markForCheck();
      }, 1500);
    }
  }

  tambahDariProduk(barang: any) {
    const item = this.keranjangService.items.find((i: any) => i.produkId === barang.produkId);
    if (item && this.sisaStok(barang) > 0) {
      this.keranjangService.tambahQty(item);
    }
  }

  kurangDariProduk(barang: any) {
    const item = this.keranjangService.items.find((i: any) => i.produkId === barang.produkId);
    if (item) {
      this.keranjangService.kurangQty(item);
    }
  }
}