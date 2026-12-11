import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ProdukdetailPage } from './produkdetail.page';

describe('ProdukdetailPage', () => {
  let component: ProdukdetailPage;
  let fixture: ComponentFixture<ProdukdetailPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideRouter([])]
    });
    fixture = TestBed.createComponent(ProdukdetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
