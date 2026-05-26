import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

@Component({
  standalone: true,
  selector: 'app-electronics',
  imports: [CommonModule],
  templateUrl: './electronics.html',
  styleUrl: './electronics.css'
})
export class ElectronicsComponent implements OnInit {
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
    this.loadElectronics();
  }

  loadElectronics(): void {
    // Sample electronics products with real images
    this.products = [
      {
        id: '1',
        name: 'Gaming Headphone',
        category: 'Electronics',
        image: '/assets/Icons/TigerHeadphones.png',
        price: 123.50,
        originalPrice: 150,
        rating: 4.0,
        reviews: 245,
        tags: ['gaming', 'headphones']
      },
      {
        id: '2',
        name: 'Wireless Headphones',
        category: 'Electronics',
        image: '/assets/Icons/PinkHeadPhone.png',
        price: 103.20,
        originalPrice: 120,
        rating: 4.5,
        reviews: 128,
        tags: ['headphones', 'wireless']
      },
      {
        id: '3',
        name: 'Headphone with Mic',
        category: 'Electronics',
        image: '/assets/Icons/JBLBlueHeaphones.png',
        price: 110.00,
        originalPrice: 140,
        rating: 4.7,
        reviews: 312,
        tags: ['headphones', 'microphone']
      },
      {
        id: '4',
        name: 'DeepCool Air Cooler',
        category: 'Electronics',
        image: '/assets/Icons/BlackCooler.png',
        price: 80.00,
        originalPrice: 120,
        rating: 4.4,
        reviews: 89,
        tags: ['cooling', 'cpu']
      },
      {
        id: '5',
        name: 'Antec Air Cooler',
        category: 'Electronics',
        image: '/assets/Icons/Cooler.png',
        price: 80.00,
        originalPrice: 100,
        rating: 4.5,
        reviews: 156,
        tags: ['cooling', 'cpu']
      },
      {
        id: '6',
        name: 'Samsung Black Phone',
        category: 'Electronics',
        image: '/assets/Icons/SamsungBlackPhone.png',
        price: 288.00,
        originalPrice: 320,
        rating: 4.6,
        reviews: 234,
        tags: ['phone', 'mobile']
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
