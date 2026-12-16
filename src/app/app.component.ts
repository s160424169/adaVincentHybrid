import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Tema } from './services/tema';
import { Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit, OnDestroy {
  isOffline = !navigator.onLine;
  abaikanOffline = false;
  showSplash = true;
  private splashTimer?: number;

  constructor(public tema: Tema,private router: Router, private cdr: ChangeDetectorRef) {
    defineCustomElements(window);
  }

  ngOnInit(): void {
    this.splashTimer = window.setTimeout(() => {
      this.showSplash = false;
      this.cdr.markForCheck()
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.splashTimer !== undefined) {
      window.clearTimeout(this.splashTimer);
    }
  }

  @HostListener('window:online')
  handleOnline(): void {
    this.isOffline = false;
    this.abaikanOffline = false;
    this.cdr.markForCheck();
  }
  @HostListener('window:offline')
  handleOffline(): void {
    this.isOffline = true;
    this.abaikanOffline = false;
    this.cdr.markForCheck();
  }

  bukaModeOffline(): void {
    this.abaikanOffline = true;
    this.cdr.detectChanges();
    this.router.navigate(['/produk']);
  }

  logout() {
    this.router.navigate(['/dashboard']);
  }
  

}