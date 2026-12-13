import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ViewDidEnter, ViewWillLeave } from '@ionic/angular';
import * as L from 'leaflet';
import { Cabang, DataCabang } from '../services/cabang';

@Component({
  selector: 'app-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
  standalone: false,
})
export class LocationPage implements OnInit, ViewDidEnter, ViewWillLeave, OnDestroy {
  lat: number = 0;
  lon: number = 0;
  statusLokasi: string = 'Mendeteksi lokasi Anda...';
  map: L.Map | null = null;
  markerLokasi: L.Marker | null = null;
  markerCabang: L.Marker[] = [];
  daftarCabang: DataCabang[] = [];

  constructor(private cabangService: Cabang, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.daftarCabang = this.cabangService.getCabang();
  }

  ionViewDidEnter() {
    this.initializeMap();
    this.getCoordinates();
  }

  ionViewWillLeave() {
    this.hapusMap();
  }

  ngOnDestroy() {
    this.hapusMap();
  }

  initializeMap() {
    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    const pusat = this.daftarCabang[0] || { lat: -7.3204, lon: 112.7676 };
    this.map = L.map('map').setView([pusat.lat, pusat.lon], 13);

    const googleStreets = L.tileLayer(
      'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }
    );
    googleStreets.addTo(this.map);

    const cabangIcon = L.icon({
      iconUrl: 'assets/icon/marker-cabang.svg',
      iconSize: [36, 46],
      iconAnchor: [18, 46],
      popupAnchor: [0, -44],
    });

    this.markerCabang = [];
    for (const cabang of this.daftarCabang) {
      const marker = L.marker([cabang.lat, cabang.lon], { icon: cabangIcon }).addTo(this.map);
      marker.bindPopup(
        `<strong>${cabang.nama}</strong><br>` +
        `<span>Alamat: ${cabang.alamat}</span><br>` +
        `<span>Jam Operasional: ${cabang.jamOperasional}</span>`
      );
      this.markerCabang.push(marker);
    }

    if (this.markerCabang.length > 0) {
      const bounds = L.featureGroup(this.markerCabang).getBounds();
      this.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
    }

    setTimeout(() => {
      this.map?.invalidateSize();
    }, 250);
  }

  getCoordinates() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.lat = position.coords.latitude;
          this.lon = position.coords.longitude;
          this.statusLokasi = 'Lokasi Anda terdeteksi';

          if (this.map) {
            if (this.markerLokasi) {
              this.markerLokasi.setLatLng([this.lat, this.lon]);
            } else {
              const userIcon = L.icon({
                iconUrl: 'assets/icon/marker-user.svg',
                iconSize: [32, 32],
                iconAnchor: [16, 16],
                popupAnchor: [0, -16],
              });
              this.markerLokasi = L.marker([this.lat, this.lon], { icon: userIcon }).addTo(this.map);
              this.markerLokasi.bindPopup('<strong>Lokasi Anda Saat Ini</strong>');
            }
          }

          this.cdr.markForCheck();
        },
        (error) => {
          console.error('Error getting location', error);
          this.statusLokasi = 'Izin lokasi ditolak atau tidak tersedia. Peta tetap menampilkan semua cabang.';
          this.cdr.markForCheck();
        }
      );
    } else {
      console.error('Geolocation is not supported in this browser.');
      this.statusLokasi = 'Geolocation tidak didukung di browser ini. Peta tetap menampilkan semua cabang.';
      this.cdr.markForCheck();
    }
  }

  fokusCabang(index: number) {
    const cabang = this.daftarCabang[index];
    const marker = this.markerCabang[index];
    if (this.map && cabang && marker) {
      this.map.flyTo([cabang.lat, cabang.lon], 15);
      marker.openPopup();
    }
  }

  fokusLokasiSaya() {
    if (this.map && this.markerLokasi && (this.lat !== 0 || this.lon !== 0)) {
      this.map.flyTo([this.lat, this.lon], 15);
      this.markerLokasi.openPopup();
    }
  }

  private hapusMap() {
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.markerLokasi = null;
      this.markerCabang = [];
    }
  }
}
