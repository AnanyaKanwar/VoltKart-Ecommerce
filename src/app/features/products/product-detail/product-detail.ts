import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { map, switchMap, take } from 'rxjs/operators';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  standalone: true,
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent implements OnInit {
  product: ProductData | null = null;
  relatedProducts: ProductData[] = [];
  selectedImageIndex: number = 0;
  quantity: number = 1;
  isLoading: boolean = true;
  activeTab: 'overview' | 'specs' | 'reviews' = 'overview';
  selectedColor: string = '';
  selectedSize: string = '';
  Math = Math;
  allProducts: ProductData[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public cartService: CartService,
    public likeService: LikeService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(
      map(params => params['id']),
      switchMap((productId: string) => {
        this.isLoading = true;
        this.product = null;

        return this.productService.getAllProducts().pipe(
          take(1),
          switchMap((cachedProducts: ProductData[]) => {
            const cachedMatch = this.findProductById(cachedProducts, productId);
            if (cachedMatch) {
              return of({ product: cachedMatch, products: cachedProducts });
            }

            return this.productService.getProducts().pipe(
              map((products: ProductData[]) => ({
                product: this.findProductById(products, productId),
                products
              }))
            );
          }),
          switchMap(({ product, products }) => {
            this.allProducts = products;
            if (product) {
              return of(product);
            }
            return this.productService.getProductById(productId);
          })
        );
      })
    ).subscribe({
      next: (product) => {
        this.product = product || null;

        if (this.product) {
          this.selectedColor = this.product.colors?.[0] || '';
          this.selectedSize = this.product.sizes?.[0] || '';
          this.loadRelatedProducts();
        } else {
          this.relatedProducts = [];
        }

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading product details:', error);
        this.product = null;
        this.relatedProducts = [];
        this.isLoading = false;
      }
    });
  }

  private findProductById(products: ProductData[], productId: string): ProductData | null {
    return products.find((product: ProductData) => {
      const normalizedId = (product as any).id || product._id;
      return normalizedId === productId;
    }) || null;
  }

  loadRelatedProducts(): void {
    if (this.product) {
      this.relatedProducts = this.allProducts
        .filter((p: ProductData) => p.category === this.product?.category && p._id !== this.product?._id)
        .slice(0, 4);
    }
  }

  selectImage(index: number): void {
    this.selectedImageIndex = index;
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addToCart(this.product);
      }
      this.quantity = 1;
    }
  }

  toggleLike(): void {
    if (!this.product) return;

    if (this.isLiked()) {
      this.likeService.removeFromLiked(this.product._id);
    } else {
      this.likeService.addToLiked(this.product);
    }
  }

  isLiked(): boolean {
    return this.product ? this.likeService.isLiked(this.product._id) : false;
  }

  getDiscountPercentage(): number {
    if (!this.product || !this.product.originalPrice) return 0;
    return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100);
  }

  goToProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  setActiveTab(tab: 'overview' | 'specs' | 'reviews'): void {
    this.activeTab = tab;
  }

  getSpecificationKeys(): string[] {
    return this.product?.specifications ? Object.keys(this.product.specifications) : [];
  }

  getRatingPercentage(rating: number): number {
    return (rating / 5) * 100;
  }

  getRatingStars(rating: number | undefined): number[] {
    if (!rating) return [];
    return Array(Math.round(rating)).fill(0);
  }

  shareProduct(): void {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: this.product?.name,
        text: this.product?.description,
        url: url
      }).catch(err => console.error('Error sharing:', err));
    } else {
      navigator.clipboard.writeText(url).then(() => {
        alert('Product link copied to clipboard!');
      });
    }
  }
}

