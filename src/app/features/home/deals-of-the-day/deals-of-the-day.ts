import { Component, signal, OnInit, OnDestroy, AfterViewInit, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-deals-of-the-day',
  imports: [CommonModule],
  templateUrl: './deals-of-the-day.html',
  styleUrl: './deals-of-the-day.css',
})
export class DealsOfTheDay implements OnInit, AfterViewInit, OnDestroy {
  protected dealProducts = signal<ProductData[]>([]);
  protected timerValues = signal({ days: 62, hours: 23, minutes: 46, seconds: 27 });
  private timerInterval: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadDealProducts();
  }

  loadDealProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        // Filter products that have a dealPrice or originalPrice
        const dealProducts = products.filter(product =>
          product.tags && product.tags.includes('deals')
        );
        this.dealProducts.set(dealProducts);
      },
      error: (error) => {
        console.error('Error loading deal products:', error);
        this.dealProducts.set([]);
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setupSliderNavigation();
    this.startTimer();
  }

  ngOnDestroy(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  private startTimer(): void {
    this.timerInterval = setInterval(() => {
      const current = this.timerValues();
      let { days, hours, minutes, seconds } = current;

      seconds--;
      if (seconds < 0) {
        seconds = 59;
        minutes--;
        if (minutes < 0) {
          minutes = 59;
          hours--;
          if (hours < 0) {
            hours = 23;
            days--;
            if (days < 0) {
              days = 62;
            }
          }
        }
      }

      this.timerValues.set({ days, hours, minutes, seconds });//error 
    }, 1000);
  }

  private setupSliderNavigation(): void {
    const container = document.getElementById('deal-products-container');
    const prevBtn = document.getElementById('deal-prev');
    const nextBtn = document.getElementById('deal-next');

    if (!container || !prevBtn || !nextBtn) return;

    const scrollAmount = 300; // Scroll distance per click

    prevBtn.addEventListener('click', () => {
      container.scrollLeft -= scrollAmount;
    });

    nextBtn.addEventListener('click', () => {
      container.scrollLeft += scrollAmount;
    });
  }

  public getStarRating(rating: number | undefined): string {
    if (!rating) return '☆☆☆☆☆';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
      stars += '★';
    }
    if (hasHalfStar) {
      stars += '✪';
    }
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars += '☆';
    }

    return stars;
  }

  public getDiscountPercentage(original: number, current: number): number {
    return Math.round(((original - current) / original) * 100);
  }

  public addProductToCart(product: ProductData): void {
    this.cartService.addToCart(product, 1);
  }

  public addProductToLiked(product: ProductData): void {
    this.likeService.addToLiked(product);
  }

  public isLiked(productId: string | number): boolean {
    return this.likeService.isLiked(productId);
  }

  public goToProductDetail(productId: string): void {
    this.router.navigate(['/product', productId]);
  }
}
