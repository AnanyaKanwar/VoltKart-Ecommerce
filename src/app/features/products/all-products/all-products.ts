import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  standalone: true,
  selector: 'app-all-products',
  imports: [CommonModule],
  templateUrl: './all-products.html',
  styleUrl: './all-products.css'
})
export class AllProductsComponent implements OnInit {
  products: ProductData[] = [];
  groupedProducts: { [key: string]: ProductData[] } = {};

  constructor(
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.groupProductsByCategory();
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.products = [];
        this.groupedProducts = {};
      }
    });
  }

  groupProductsByCategory(): void {
    this.groupedProducts = {};
    this.products.forEach(product => {
      if (!this.groupedProducts[product.category]) {
        this.groupedProducts[product.category] = [];
      }
      this.groupedProducts[product.category].push(product);
    });
  }

  getCategories(): string[] {
    return Object.keys(this.groupedProducts);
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

