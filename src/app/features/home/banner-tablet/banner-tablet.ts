import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Slide {
  title: string;
  originalPrice: string;
  price: string;
  discount: number;
  image: string;
  bgColor: string;
}

@Component({
  selector: 'app-banner-tablet',
  imports: [CommonModule],
  templateUrl: './banner-tablet.html',
  styleUrl: './banner-tablet.css',
})
export class BannerTablet implements OnInit, OnDestroy {
  currentSlide = 0;
  private autoplayInterval: any;

  constructor(private cdr: ChangeDetectorRef) {}

  slides: Slide[] = [
    {
      title: 'Galaxy Tab S6 Lite Android Tablet',
      originalPrice: '$320',
      price: '$288',
      discount: 35,
      image: 'bannerSlider.png',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
    },
    {
      title: 'iPad Mini 6th Generation Tablet',
      originalPrice: '$399',
      price: '$299',
      discount: 25,
      image: 'IPadMini.png',
      bgColor: 'bg-gradient-to-r from-purple-500 to-pink-500',
    },
    {
      title: 'iPhone Green Pro Max',
      originalPrice: '$999',
      price: '$799',
      discount: 20,
      image: 'IphoneGreen.png',
      bgColor: 'bg-gradient-to-r from-green-500 to-emerald-600',
    },
    {
      title: 'Samsung Galaxy Black Phone',
      originalPrice: '$899',
      price: '$649',
      discount: 28,
      image: 'SamsungBlackPhone.png',
      bgColor: 'bg-gradient-to-r from-gray-700 to-gray-900',
    },
  ];

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.cdr.markForCheck();
  }

  prevSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.cdr.markForCheck();
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.cdr.markForCheck();
  }

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  private startAutoplay(): void {
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, 3000);
  }

  private stopAutoplay(): void {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }
}
