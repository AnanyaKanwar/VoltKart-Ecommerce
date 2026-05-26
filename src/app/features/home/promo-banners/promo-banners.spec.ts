import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromoBanners } from './promo-banners';

describe('PromoBanners', () => {
  let component: PromoBanners;
  let fixture: ComponentFixture<PromoBanners>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromoBanners],
    }).compileComponents();

    fixture = TestBed.createComponent(PromoBanners);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
