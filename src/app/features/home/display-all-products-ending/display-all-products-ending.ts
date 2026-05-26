import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';
import { ProductData } from '../../../core/models/product.model';

interface SidebarProducts {
  discount: ProductData[];
  featured: ProductData[];
  selling: ProductData[];
}

@Component({
  selector: 'app-display-all-products-ending',
  imports: [CommonModule],
  templateUrl: './display-all-products-ending.html',
  styleUrl: './display-all-products-ending.css',
})
export class DisplayAllProductsEnding implements OnInit, AfterViewInit {
  private sidebarProducts: SidebarProducts = {
    discount: [],
    featured: [],
    selling: [],
  };
  isLoading = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private cartService: CartService,
    private likeService: LikeService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProductsFromBackend();
  }

  loadProductsFromBackend(): void {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (products: ProductData[]) => {
        this.sidebarProducts.discount = products.slice(0, 3);
        this.sidebarProducts.featured = products.slice(3, 6);
        this.sidebarProducts.selling = products.slice(6, 9);
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('❌ Error loading products:', error);
        this.isLoading = false;
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    
    this.renderSidebarProducts('discount-products', 'discount');
    this.renderSidebarProducts('featured-products', 'featured');
    this.renderSidebarProducts('selling-products', 'selling');
  }

  private renderSidebarProducts(containerId: string, type: keyof SidebarProducts): void {
    const container = document.getElementById(containerId);
    
    if (!container) {
      return;
    }

    let html = '';
    this.sidebarProducts[type].forEach((product: ProductData) => {
      const stars = this.getStarRating(product.rating);
      const likedClass = this.likeService.isLiked(product._id) ? 'liked' : '';
      
      html += `
        <div class="sidebar-product-wrapper w-full md:w-[366px] h-auto md:h-[154px] flex flex-col md:flex-row gap-3 md:gap-10 relative cursor-pointer hover:shadow-lg transition-shadow" data-product-id="${product._id}">
          <div class="sidebar-image-wrapper relative w-full md:w-[121.19px] h-32 md:h-[141px] bg-[#ECEFF4] flex items-center justify-center flex-shrink-0 rounded">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain p-2">
            <div class="sidebar-hover-actions absolute inset-0 flex items-center justify-center gap-3 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-black/30 rounded">
              <button class="sidebar-like-btn-hover" title="Add to Favorites" data-product-id="${product._id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="text-pink-500">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
              <button class="sidebar-cart-btn-hover" title="Add to Cart" data-product-id="${product._id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="text-blue-500">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="flex flex-col justify-center gap-1">
            <p class="text-[#55585B] text-xs md:text-sm">${product.category}</p>
            <h1 class="font-[roboto] font-bold text-sm md:text-base">${product.name}</h1>
            <p class="text-[#FFA500] text-xs md:text-sm">${stars} <span class="text-[#999999] text-xs">(${product.reviews} Reviews)</span></p>
            <div class="flex items-center gap-2">
              ${product.originalPrice ? `<span class="text-[#a5a5a5] text-xs line-through">$${product.originalPrice.toFixed(2)}</span>` : ''}
              <p class="text-[#405FF2] font-semibold text-sm md:text-base">$${product.price.toFixed(2)}</p>
            </div>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
    this.attachProductEventListeners(containerId);
  }

  private attachProductEventListeners(containerId: string): void {
    const container = document.getElementById(containerId);
    if (!container) return;

    const productWrappers = container.querySelectorAll('.sidebar-product-wrapper');
    productWrappers.forEach(wrapper => {
      wrapper.addEventListener('click', (e) => {
        const productId = (wrapper as HTMLElement).getAttribute('data-product-id');
        if (productId) {
          this.router.navigate(['/product', productId]);
        }
      });
    });

    const likeButtons = container.querySelectorAll('.sidebar-like-btn-hover');
    likeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const productId = (btn as HTMLElement).getAttribute('data-product-id');
        const product = this.findProductById(productId);
        if (product) {
          this.likeService.addToLiked(product);
        }
      });
    });

    const cartButtons = container.querySelectorAll('.sidebar-cart-btn-hover');
    cartButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const productId = (btn as HTMLElement).getAttribute('data-product-id');
        const product = this.findProductById(productId);
        if (product) {
          this.cartService.addToCart(product, 1);
        }
      });
    });
  }

  private findProductById(id: string | null): ProductData | undefined {
    if (!id) return undefined;
    
    for (const type of Object.keys(this.sidebarProducts) as Array<keyof SidebarProducts>) {
      const product = this.sidebarProducts[type].find(p => p._id === id);
      if (product) return product;
    }
    return undefined;
  }

  private getStarRating(rating: number | undefined): string {
    if (!rating) return '☆☆☆☆☆';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    return stars;
  }
}
