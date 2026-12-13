import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ViewWillEnter, ViewWillLeave } from '@ionic/angular';
import { Produk } from '../services/produk';
import { Keranjang } from '../services/keranjang';
import { Dexieservice } from '../services/dexieservice';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false,
})
export class ProdukPage implements OnInit, ViewWillEnter, ViewWillLeave {
  items: any[] = [];
  kataKunciCari: string = '';
  kolom: number = 1;
  notifikasi: string = '';
  tampilNotif: boolean = false;
  isLoading: boolean = false;
  pesanError: string = '';
  isOffline: boolean = false;
  dariCache: boolean = false;

  constructor(private produkservice: Produk, public keranjangService: Keranjang,
    private cdr: ChangeDetectorRef, private dex: Dexieservice) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.isOffline = !navigator.onLine;
    window.addEventListener('online', this.kembaliOnline);
    window.addEventListener('offline', this.kembaliOffline);
    this.muatProduk();
  }

  ionViewWillLeave() {
    window.removeEventListener('online', this.kembaliOnline);
    window.removeEventListener('offline', this.kembaliOffline);
  }

  kembaliOffline = () => {
    this.isOffline = true;
    this.cdr.markForCheck();
  }

  kembaliOnline = () => {
    this.isOffline = false;
    this.cdr.markForCheck();
    setTimeout(() => {
      this.muatProduk();
    }, 1000);
  }

  muatProduk() {
    this.isLoading = true;
    this.pesanError = '';
    this.produkservice.produkList().subscribe({
      next: (data) => {
        this.items = data;
        this.dariCache = false;
        this.dex.simpanProduk(data);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.dex.getAllProduk().then((cache) => {
          if (cache.length > 0) {
            this.items = cache;
            this.dariCache = true;
          } else {
            this.pesanError = 'Gagal memuat produk. Periksa koneksi internet lalu coba lagi.';
          }
          this.isLoading = false;
          this.cdr.markForCheck();
        });
      }
    });
  }

  setKolom(jumlah: number) {
    this.kolom = jumlah;
  }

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