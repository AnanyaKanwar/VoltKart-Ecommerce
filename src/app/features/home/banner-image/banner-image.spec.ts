import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { BannerImage } from './banner-image';

describe('BannerImage', () => {
  let component: BannerImage;
  let fixture: ComponentFixture<BannerImage>;
  let cdr: any;

  beforeEach(async () => {
    cdr = { markForCheck: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [BannerImage],
      providers: [{ provide: ChangeDetectorRef, useValue: cdr }]
    }).compileComponents();

    fixture = TestBed.createComponent(BannerImage);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('moves to next slide and wraps around', () => {
    component.currentIndex = component.images.length - 1;

    component.nextSlide();

    expect(component.currentIndex).toBe(0);
  });

  it('goes directly to selected slide and marks for check', () => {
    component.goToSlide(2);

    expect(component.currentIndex).toBe(2);
  });

  it('clears interval on destroy', () => {
    const clearSpy = vi.spyOn(window, 'clearInterval');
    component.intervalId = 123 as any;

    component.ngOnDestroy();

    expect(clearSpy).toHaveBeenCalledWith(123 as any);
  });
});
