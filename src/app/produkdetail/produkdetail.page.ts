import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produk } from '../services/produk';
import { Dexieservice } from '../services/dexieservice';

@Component({
  selector: 'app-produkdetail',
  templateUrl: './produkdetail.page.html',
  styleUrls: ['./produkdetail.page.scss'],
  standalone: false,
})
export class ProdukdetailPage implements OnInit {
  produk: any = null;
  isLoading: boolean = false;
  pesanError: string = '';

  constructor(private route: ActivatedRoute, private produkservice: Produk,
              private cdr: ChangeDetectorRef, private dex: Dexieservice) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.isLoading = true;
      this.pesanError = '';
      this.produkservice.produkDetail(params['id']).subscribe({
        next: (data) => {
          this.produk = data;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.dex.getProduk(Number(params['id'])).then((cache) => {
            if (cache) {
              this.produk = cache;
            } else {
              this.produk = null;
              this.pesanError = 'Gagal memuat detail produk.';
            }
            this.isLoading = false;
            this.cdr.markForCheck();
          });
        }
      });
    });
  }
}