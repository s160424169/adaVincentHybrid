import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ViewWillEnter } from '@ionic/angular';
import { HttpErrorResponse } from '@angular/common/http';
import { Transaksi } from '../services/transaksi';

interface RingkasanTransaksi {
  id: number;
  tanggal: string;
  total: number;
  namaPelanggan: string;
  jumlahProduk: number;
}

@Component({
  selector: 'app-transaksi',
  templateUrl: './transaksi.page.html',
  styleUrls: ['./transaksi.page.scss'],
  standalone: false,
})
export class TransaksiPage implements OnInit, ViewWillEnter {
  riwayat: RingkasanTransaksi[] = [];
  isLoading: boolean = false;
  pesanError: string = '';

  constructor(private transaksi: Transaksi, private cdr: ChangeDetectorRef) { }
  
  ionViewWillEnter() {
    this.muatTransaksi();
  }

  ngOnInit() {
  }

  muatTransaksi() {
    this.isLoading = true;
    this.pesanError = '';
    this.transaksi.transaksiList().subscribe({
      next: (data) => {
        this.riwayat = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.pesanError = error.status === 404
          ? 'Endpoint transaksi.php tidak ditemukan di server (404).'
          : 'Gagal memuat riwayat transaksi. Periksa koneksi internet lalu coba lagi.';
        this.cdr.markForCheck();
      }
    });
  }
}
