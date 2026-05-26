import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-trending-products',
  imports: [CommonModule],
  templateUrl: './trending-products.html',
  styleUrl: './trending-products.css',
})
export class TrendingProducts implements OnInit {
  protected trendingProducts = signal<ProductData[]>([]);
  public cartService: CartService;
  public likeService: LikeService;
  protected currentFilter = signal<string>('new');
  protected filteredProducts = signal<ProductData[]>([]);

  constructor(
    cartService: CartService,
    likeService: LikeService,
    private router: Router,
    private productService: ProductService
  ) {
    this.cartService = cartService;
    this.likeService = likeService;
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.trendingProducts.set(products);
        this.filterProducts(this.currentFilter());
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.trendingProducts.set([]);
      }
    });
  }

  filterProducts(filter: string): void {
    this.currentFilter.set(filter);
    const products = this.trendingProducts().filter(
      (product: ProductData) => product.tags && product.tags.includes(filter)
    );
    this.filteredProducts.set(products);
  }

  getStarRating(rating: number | undefined): string {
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

  isActiveTab(filter: string): boolean {
    return this.currentFilter() === filter;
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
