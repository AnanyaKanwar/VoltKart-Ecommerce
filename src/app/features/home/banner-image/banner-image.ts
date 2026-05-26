import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banner-image',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banner-image.html',
  styleUrls: ['./banner-image.css']
})
export class BannerImage implements OnInit, OnDestroy {

  images = [
    '/assets/Images/bannerImage/bannerWatches.png',
    '/assets/Images/bannerImage/bannerjbl.png',
    '/assets/Images/bannerImage/bannerEarphones.png',
    '/assets/Images/bannerImage/deepcool.png'
  ];

  currentIndex = 0;
  intervalId: any;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
      this.cdr.markForCheck();
    }, 3000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
    this.cdr.markForCheck();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}
