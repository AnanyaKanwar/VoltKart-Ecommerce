import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  standalone: true,
  selector: 'app-featured-products',
  imports: [CommonModule],
  templateUrl: './featured-products.html',
  styleUrl: './featured-products.css'
})
export class FeaturedProductsComponent implements OnInit {
  products: ProductData[] = [];

  constructor(
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products.filter(product =>
          product.tags && product.tags.includes('featured')
        );
      },
      error: (error) => {
        console.error('Error loading featured products:', error);
        this.products = [];
      }
    });
  }

  addToCart(product: ProductData): void {
    this.cartService.addToCart(product);
  }

  toggleLike(product: ProductData): void {
    if (this.isLiked(product._id)) {
      this.likeService.removeFromLiked(product._id);
    } else {
      this.likeService.addToLiked(product);
    }
  }

  isLiked(productId: string): boolean {
    return this.likeService.isLiked(productId);
  }

  getDiscountPercentage(originalPrice: number | undefined, price: number): number {
    if (!originalPrice) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  viewProductDetail(productId: string): void {
    this.router.navigate(['/product', productId]);
  }
}
