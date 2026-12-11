import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Transaksi } from '../services/transaksi';

interface ItemTransaksi {
  produkId: number;
  nama: string;
  gambar: string;
  qty: number;
  hargaSatuan: number;
  subtotal: number;
}

interface Pelanggan {
  nama: string;
  telepon: string;
}

interface TransaksiDetail {
  id: number;
  tanggal: string;
  total: number;
  pelanggan: Pelanggan;
  items: ItemTransaksi[];
}

@Component({
  selector: 'app-transaksidetail',
  templateUrl: './transaksidetail.page.html',
  styleUrls: ['./transaksidetail.page.scss'],
  standalone: false,
})
export class TransaksidetailPage implements OnInit {
  trx!: TransaksiDetail;
  isLoading: boolean = false;
  pesanError: string = '';

  constructor(private route: ActivatedRoute, private transaksi: Transaksi, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.isLoading = true;
      this.pesanError = '';
      this.transaksi.transaksiDetail(params['id']).subscribe({
        next: (data: TransaksiDetail) => {
          this.trx = data;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          this.isLoading = false;
          this.pesanError = error.status === 404
            ? 'Endpoint transaksidetail.php tidak ditemukan di server (404).'
            : 'Gagal memuat detail transaksi.';
          this.cdr.markForCheck();
        }
      });
    });
  }

}
