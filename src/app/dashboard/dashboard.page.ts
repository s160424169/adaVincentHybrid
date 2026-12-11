import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ViewWillEnter } from '@ionic/angular';
import { HttpErrorResponse } from '@angular/common/http';
import { Transaksi } from '../services/transaksi';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false,
})
export class DashboardPage implements OnInit, ViewWillEnter {
  ringkasan: any = { jumlahProduk: 0, transaksiHariIni: 0, produkTerlaris: '-', produkBelumTerjual: [] };
  isLoading: boolean = false;
  pesanError: string = '';

  constructor(private transaksi: Transaksi, private cdr: ChangeDetectorRef) { }

  ionViewWillEnter() {
    this.muatDashboard();
  }

  ngOnInit() {
  }

  muatDashboard() {
    this.isLoading = true;
    this.pesanError = '';
    this.transaksi.dashboard().subscribe({
      next: (data) => {
        this.ringkasan = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.pesanError = error.status === 404
          ? 'Endpoint dashboard.php tidak ditemukan di server (404).'
          : 'Gagal memuat ringkasan. Periksa koneksi internet lalu coba lagi.';
        this.cdr.markForCheck();
      }
    });
  }
}
