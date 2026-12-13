import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, timeout } from 'rxjs/operators';
import { API_URL } from './api';

@Injectable({
  providedIn: 'root'
})
export class Produk {
  private readonly http = inject(HttpClient);

  private header() {
    return new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
  }

  produkList(): Observable<any> {
    return this.http.get<any[]>(API_URL + 'produk.php').pipe(
      timeout(8000),
      map(items => items.map(item => this.normalisasiProduk(item)))
    );
  }

  produkDetail(id: number): Observable<any> {
    return this.http.get<any>(API_URL + 'produkdetail.php?id=' + id).pipe(
      timeout(8000),
      map(item => this.normalisasiProduk(item))
    );
  }

  tambahProduk(p_nama: string, p_hargaBeli: number, p_hargaJual: number, p_stok: number, p_kategori: string, p_gambar: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('nama', p_nama);
    body.set('hargaBeli', p_hargaBeli.toString());
    body.set('hargaJual', p_hargaJual.toString());
    body.set('stok', p_stok.toString());
    body.set('kategori', p_kategori);
    body.set('gambar', p_gambar || '');
    return this.http.post(API_URL + 'produktambah.php', body.toString(), { headers: this.header() }).pipe(
      timeout(10000)
    );
  }

  editProduk(p_id: number, p_nama: string, p_hargaBeli: number, p_hargaJual: number, p_stok: number, p_kategori: string, p_gambar: string): Observable<any> {
    const body = new URLSearchParams();
    body.set('produkId', p_id.toString());
    body.set('nama', p_nama);
    body.set('hargaBeli', p_hargaBeli.toString());
    body.set('hargaJual', p_hargaJual.toString());
    body.set('stok', p_stok.toString());
    body.set('kategori', p_kategori);
    body.set('gambar', p_gambar || '');
    return this.http.post(API_URL + 'produkubah.php', body.toString(), { headers: this.header() }).pipe(
      timeout(10000)
    );
  }

  uploadImage(p_nama: string, p_base64: string) {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const body = new URLSearchParams();
    body.set('nama', p_nama.toString());
    body.set('base64', p_base64.toString());
    const urlEncodedData = body.toString();
    return this.http.post("https://ubaya.fun/hybrid/160424154/upload_img.php", urlEncodedData, { headers });
  }

  hapusProduk(p_id: number): Observable<any> {
    const body = new URLSearchParams();
    body.set('produkId', p_id.toString());
    return this.http.post(API_URL + 'produkhapus.php', body.toString(), { headers: this.header() }).pipe(
      timeout(10000)
    );
  }

  private normalisasiProduk(item: any): any {
    return {
      ...item,
      produkId: Number(item.produkId ?? item.id),
      gambar: item.gambar ?? item.foto ?? '',
      hargaBeli: Number(item.hargaBeli ?? item.harga_beli ?? 0),
      hargaJual: Number(item.hargaJual ?? item.harga_jual ?? 0),
      stok: Number(item.stok ?? 0)
    };
  }
}
