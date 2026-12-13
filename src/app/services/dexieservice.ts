import { Injectable } from '@angular/core';
import Dexie from 'dexie';

export interface MyProduk {
  produkId: number;
  nama: string;
  hargaBeli: number;
  hargaJual: number;
  stok: number;
  kategori: string;
  gambar: string;
}

@Injectable({
  providedIn: 'root',
})
export class Dexieservice extends Dexie {
  produk: Dexie.Table<MyProduk, number>;

  constructor() {
    super('SimobileDB');
    this.version(1).stores({
      produk: 'produkId, nama',
    });
    this.produk = this.table('produk');
  }

  async simpanProduk(items: any[]): Promise<void> {
    await this.produk.clear();
    for (const p of items) {
      await this.produk.put(p);
    }
  }

  async getAllProduk(): Promise<MyProduk[]> {
    return this.produk.toArray();
  }

  async getProduk(id: number): Promise<MyProduk | undefined> {
    return this.produk.get(id);
  }
}