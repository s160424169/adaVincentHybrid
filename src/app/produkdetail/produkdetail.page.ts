import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Produk } from '../services/produk';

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

  constructor(private route: ActivatedRoute, private produkservice: Produk, private cdr: ChangeDetectorRef) { }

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
          this.produk = null;
          this.isLoading = false;
          this.pesanError = 'Gagal memuat detail produk.';
          this.cdr.markForCheck();
        }
      });
    });
  }
}
