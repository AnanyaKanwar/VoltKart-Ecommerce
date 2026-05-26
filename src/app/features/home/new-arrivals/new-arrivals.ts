import { Component, signal, OnInit, AfterViewInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-new-arrivals',
  imports: [CommonModule],
  templateUrl: './new-arrivals.html',
  styleUrl: './new-arrivals.css',
})
export class NewArrivals implements OnInit, AfterViewInit, OnDestroy {
  protected newArrivalProducts = signal<ProductData[]>([]);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadNewArrivals();
  }

  loadNewArrivals(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        const newProducts = products.filter(product =>
          product.tags && product.tags.includes('new')
        );
        this.newArrivalProducts.set(newProducts);
      },
      error: (error) => {
        console.error('Error loading new arrivals:', error);
        this.newArrivalProducts.set([]);
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setupSliderNavigation();
  }

  ngOnDestroy(): void {
  }

  private setupSliderNavigation(): void {
    const container = document.getElementById('new-arrivals-container');
    const prevBtn = document.getElementById('arrival-prev');
    const nextBtn = document.getElementById('arrival-next');

    if (!container || !prevBtn || !nextBtn) return;

    const scrollAmount = 300;

    prevBtn.addEventListener('click', () => {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  protected getStarRating(rating: number | undefined): string {
    if (!rating) return '☆☆☆☆☆';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    return stars;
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
