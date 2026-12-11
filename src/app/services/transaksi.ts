import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { API_URL } from './api';

@Injectable({ providedIn: 'root' })
export class Transaksi {
  private readonly http = inject(HttpClient);

  transaksiList(): Observable<any> {
    return this.http.get(API_URL + 'transaksi.php').pipe(timeout(10000));
  }

  transaksiDetail(id: number): Observable<any> {
    return this.http.get(API_URL + 'transaksidetail.php?id=' + id).pipe(timeout(10000));
  }

  dashboard(): Observable<any> {
    return this.http.get(API_URL + 'dashboard.php').pipe(timeout(10000));
  }

  konfirmasi(items: any[], namaPelanggan: string, telepon: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const ringkas = items.map(i => ({ produkId: i.produkId, qty: i.qty }));
    const body = new URLSearchParams();
    body.set('items', JSON.stringify(ringkas));
    body.set('namaPelanggan', namaPelanggan);
    body.set('telepon', telepon);
    return this.http.post(API_URL + 'transaksitambah.php', body.toString(), { headers }).pipe(timeout(10000));
  }
}
