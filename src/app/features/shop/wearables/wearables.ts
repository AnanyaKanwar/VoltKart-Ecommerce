import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

@Component({
  standalone: true,
  selector: 'app-wearables',
  imports: [CommonModule],
  templateUrl: './wearables.html',
  styleUrl: './wearables.css'
})
export class WearablesComponent implements OnInit {
  products: any[] = [];
  filteredProducts: any[] = [];
  selectedFilter = 'all';
  selectedProduct: any = null;
  showDetailModal = false;
  Math = Math;

  constructor(
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadWearables();
  }

  loadWearables(): void {
    // Sample wearables products with real images
    this.products = [
      {
        id: '1',
        name: 'SmartWatch Pro',
        category: 'Wearables',
        image: '/assets/Icons/SmartWatchBlack.png',
        price: 199.99,
        originalPrice: 250,
        rating: 4.6,
        reviews: 178,
        tags: ['smartwatch', 'fitness']
      },
      {
        id: '2',
        name: 'iPhone 14 Pro',
        category: 'Wearables',
        image: '/assets/Icons/IphoneGreen.png',
        price: 1019.15,
        originalPrice: 1200,
        rating: 4.4,
        reviews: 92,
        tags: ['phone', 'wearable']
      },
      {
        id: '3',
        name: 'Apple iPad Air',
        category: 'Wearables',
        image: '/assets/Icons/IPadMini.png',
        price: 949.05,
        originalPrice: 1100,
        rating: 4.5,
        reviews: 134,
        tags: ['tablet', 'wearable']
      },
      {
        id: '4',
        name: 'Wireless Gaming Headphones',
        category: 'Wearables',
        image: '/assets/Icons/TigerHeadphones.png',
        price: 123.50,
        originalPrice: 150,
        rating: 4.7,
        reviews: 267,
        tags: ['headphones', 'audio']
      },
      {
        id: '5',
        name: 'Pink Wireless Headphones',
        category: 'Wearables',
        image: '/assets/Icons/PinkHeadPhone.png',
        price: 103.20,
        originalPrice: 120,
        rating: 4.3,
        reviews: 145,
        tags: ['headphones', 'wireless']
      },
      {
        id: '6',
        name: 'JBL Blue Headphones',
        category: 'Wearables',
        image: '/assets/Icons/JBLBlueHeaphones.png',
        price: 110.00,
        originalPrice: 140,
        rating: 4.5,
        reviews: 203,
        tags: ['headphones', 'audio']
      }
    ];
    this.filteredProducts = this.products;
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product);
  }

  toggleLike(product: any): void {
    if (this.likeService.isLiked(product.id)) {
      this.likeService.removeFromLiked(product.id);
    } else {
      this.likeService.addToLiked(product);
    }
  }

  filterProducts(filter: string): void {
    this.selectedFilter = filter;
    if (filter === 'all') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.tags.includes(filter));
    }
  }

  viewProductDetail(product: any): void {
    this.router.navigate(['/product', product.id]);
  }

  openDetailModal(product: any): void {
    this.selectedProduct = product;
    this.showDetailModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.selectedProduct = null;
    document.body.style.overflow = 'auto';
  }

  addToCartFromModal(product: any): void {
    this.addToCart(product);
    this.closeDetailModal();
  }
}
