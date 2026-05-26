import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { BannerTablet } from './banner-tablet';

describe('BannerTablet', () => {
  let component: BannerTablet;
  let fixture: ComponentFixture<BannerTablet>;
  let cdr: any;

  beforeEach(async () => {
    cdr = { markForCheck: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [BannerTablet],
      providers: [{ provide: ChangeDetectorRef, useValue: cdr }]
    }).compileComponents();

    fixture = TestBed.createComponent(BannerTablet);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('moves to next and previous slides with wrapping', () => {
    component.currentSlide = component.slides.length - 1;

    component.nextSlide();
    expect(component.currentSlide).toBe(0);

    component.prevSlide();
    expect(component.currentSlide).toBe(component.slides.length - 1);
  });

  it('goes to provided slide index', () => {
    component.goToSlide(1);

    expect(component.currentSlide).toBe(1);
  });
});
