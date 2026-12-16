import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';

import { AppComponent } from './app.component';

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('shows the offline fallback when the connection is lost', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.offline-fallback')).toBeNull();

    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();
    expect(app.isOffline).toBe(true);
    expect(fixture.nativeElement.querySelector('.offline-fallback')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.offline-btn')).not.toBeNull();

    app.abaikanOffline = true;
    window.dispatchEvent(new Event('online'));
    fixture.detectChanges();
    expect(app.isOffline).toBe(false);
    expect(app.abaikanOffline).toBe(false);
    expect(fixture.nativeElement.querySelector('.offline-fallback')).toBeNull();
    fixture.destroy();
  });

  it('navigates to products when offline mode is selected', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    app.bukaModeOffline();

    expect(app.abaikanOffline).toBe(true);
    expect(navigateSpy).toHaveBeenCalledWith(['/produk']);
    navigateSpy.mockRestore();
    fixture.destroy();
  });

});
