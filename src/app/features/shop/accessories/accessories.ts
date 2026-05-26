import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

@Component({
  standalone: true,
  selector: 'app-accessories',
  imports: [CommonModule],
  templateUrl: './accessories.html',
  styleUrl: './accessories.css'
})
export class AccessoriesComponent implements OnInit {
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
    this.loadAccessories();
  }

  loadAccessories(): void {
    // Sample accessories products with real images
    this.products = [
      {
        id: '1',
        name: 'Gaming Headphone Bundle',
        category: 'Accessories',
        image: '/assets/Icons/TigerHeadphones.png',
        price: 123.50,
        originalPrice: 150,
        rating: 4.5,
        reviews: 156,
        tags: ['headphones', 'bundle']
      },
      {
        id: '2',
        name: 'Pink Headphone Accessory',
        category: 'Accessories',
        image: '/assets/Icons/PinkHeadPhone.png',
        price: 103.20,
        originalPrice: 120,
        rating: 4.2,
        reviews: 78,
        tags: ['headphones', 'accessory']
      },
      {
        id: '3',
        name: 'JBL Headphone Accessories',
        category: 'Accessories',
        image: '/assets/Icons/JBLBlueHeaphones.png',
        price: 110.00,
        originalPrice: 140,
        rating: 4.6,
        reviews: 234,
        tags: ['headphones', 'parts']
      },
      {
        id: '4',
        name: 'Cooling System Accessories',
        category: 'Accessories',
        image: '/assets/Icons/BlackCooler.png',
        price: 80.00,
        originalPrice: 120,
        rating: 4.7,
        reviews: 312,
        tags: ['cooling', 'parts']
      },
      {
        id: '5',
        name: 'CPU Cooler Accessories',
        category: 'Accessories',
        image: '/assets/Icons/Cooler.png',
        price: 80.00,
        originalPrice: 100,
        rating: 4.4,
        reviews: 189,
        tags: ['cooling', 'accessories']
      },
      {
        id: '6',
        name: 'SmartWatch Accessories',
        category: 'Accessories',
        image: '/assets/Icons/SmartWatchBlack.png',
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.3,
        reviews: 145,
        tags: ['smartwatch', 'strap']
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
