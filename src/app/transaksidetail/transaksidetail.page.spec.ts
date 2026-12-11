import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { TransaksidetailPage } from './transaksidetail.page';

describe('TransaksidetailPage', () => {
  let component: TransaksidetailPage;
  let fixture: ComponentFixture<TransaksidetailPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter([])]
    });
    fixture = TestBed.createComponent(TransaksidetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
