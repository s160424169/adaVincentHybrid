import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Keranjang {
  items: any[] = [];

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
  }

  hapus(produkId: number) {
    this.items = this.items.filter(i => i.produkId !== produkId);
  }

  hapusDipilih() {
    this.items = this.items.filter(i => !i.dipilih);
  }

  tambahQty(item: any) {
    if (item.qty < item.stok) {
      item.qty++;
    }
  }

  kurangQty(item: any) {
    if (item.qty > 1) {
      item.qty--;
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
  }
}