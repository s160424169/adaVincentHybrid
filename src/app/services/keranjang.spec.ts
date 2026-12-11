import { TestBed } from '@angular/core/testing';
import { Keranjang } from './keranjang';

describe('Keranjang', () => {
  let service: Keranjang;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Keranjang);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('does not increase quantity beyond available stock', () => {
    service.tambahkan({ produkId: 1, nama: 'Produk', hargaJual: 1000, stok: 1 });
    service.tambahkan({ produkId: 1, nama: 'Produk', hargaJual: 1000, stok: 1 });

    expect(service.items[0].qty).toBe(1);
  });

  it('calculates remaining stock for selected items externally', () => {
    service.tambahkan({ produkId: 1, nama: 'Produk', hargaJual: 1000, stok: 3 });
    service.tambahQty(service.items[0]);

    expect(service.items[0].qty).toBe(2);
  });
});
