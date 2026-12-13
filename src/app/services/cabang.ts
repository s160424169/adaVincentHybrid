import { Injectable } from '@angular/core';

export interface DataCabang {
  id: number;
  nama: string;
  alamat: string;
  jamOperasional: string;
  lat: number;
  lon: number;
}

@Injectable({
  providedIn: 'root',
})
export class Cabang {
  daftarCabang: DataCabang[] = [
    {
      id: 1,
      nama: 'Toko Makmur Jaya - Pusat (Tenggilis)',
      alamat: 'Jl. Raya Kalirungkut No. 45, Tenggilis Mejoyo, Surabaya',
      jamOperasional: 'Setiap Hari, 07.00 - 21.00 WIB',
      lat: -7.3204,
      lon: 112.7676,
    },
    {
      id: 2,
      nama: 'Toko Makmur Jaya - Cabang Rungkut',
      alamat: 'Jl. Rungkut Madya No. 88, Gunung Anyar, Surabaya',
      jamOperasional: 'Senin - Sabtu, 08.00 - 20.00 WIB',
      lat: -7.3335,
      lon: 112.7892,
    },
    {
      id: 3,
      nama: 'Toko Makmur Jaya - Cabang Ketintang',
      alamat: 'Jl. Ketintang Baru No. 12, Gayungan, Surabaya',
      jamOperasional: 'Setiap Hari, 08.00 - 21.00 WIB',
      lat: -7.3168,
      lon: 112.7318,
    },
  ];

  getCabang(): DataCabang[] {
    return this.daftarCabang;
  }
}
