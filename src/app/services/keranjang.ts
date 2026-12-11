import { Injectable } from '@angular/core';
import { Storage } from './storage';

@Injectable({ providedIn: 'root' })
export class Keranjang {
  items: any[] = [];

  constructor(private storage: Storage){
    this.items = this.storage.get('keranjang', [])
  }

  simpanLocalStorage(){
    this.storage.set('keranjang', this.items)
  }

  tambahkan(item: any) {
    const ada = this.items.find(i => i.produkId === item.produkId);
    if (ada) {
      ada.stok = item.stok;
      if (ada.qty < ada.stok) {
        ada.qty++;
      }
    } else {
      this.items.push({ ...item, qty: 1, dipilih: true });
    }
    this.items = [...this.items];
    this.simpanLocalStorage()
  }

  hapus(produkId: number) {
    this.items = this.items.filter(i => i.produkId !== produkId);
    this.simpanLocalStorage()
  }

  hapusDipilih() {
    this.items = this.items.filter(i => !i.dipilih);
    this.simpanLocalStorage()
  }

  tambahQty(item: any) {
    if (item.qty < item.stok) {
      item.qty++;
      this.simpanLocalStorage()
    }
  }

  kurangQty(item: any) {
    if (item.qty > 1) {
      item.qty--;
      this.simpanLocalStorage()
    } else {
      this.hapus(item.produkId);
    }
  }

  get totalHarga(): number {
    return this.items.filter(i => i.dipilih).reduce((total, i) => total + i.hargaJual * i.qty, 0);
  }

  get jumlahItem(): number {
    return this.items.filter(i => i.dipilih).reduce((total, i) => total + i.qty, 0);
  }

  get jumlahDipilih(): number {
    return this.items.filter(i => i.dipilih).length;
  }

  kosongkan() {
    this.items = [];
    this.simpanLocalStorage()
  }
}