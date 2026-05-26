import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductData } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

interface ElectronicProduct extends ProductData {
  discount?: number;
}

@Component({
  selector: 'app-electronic-gadgets',
  imports: [CommonModule],
  templateUrl: './electronic-gadgets.html',
  styleUrl: './electronic-gadgets.css',
})
export class ElectronicGadgets implements OnInit {
  protected electronicsProducts = signal<ElectronicProduct[]>([]);
  isLoading = signal(false);

  constructor(
    public cartService: CartService,
    public likeService: LikeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadElectronics();
  }

  loadElectronics(): void {
    this.isLoading.set(true);

    const electronicsData: ElectronicProduct[] = [
      {
        _id: '1',
        name: 'Gaming Headphone',
        category: 'Electronics',
        image: '/assets/Icons/TigerHeadphones.png',
        price: 123.50,
        originalPrice: 150,
        rating: 4.0,
        reviews: 245,
        tags: ['gaming', 'headphones'],
        discount: 18
      },
      {
        _id: '2',
        name: 'Headphones Wireless',
        category: 'Electronics',
        image: '/assets/Icons/PinkHeadPhone.png',
        price: 103.20,
        originalPrice: 120,
        rating: 4.5,
        reviews: 128,
        tags: ['headphones', 'wireless'],
        discount: 14
      },
      {
        _id: '3',
        name: 'Headphone with Mic',
        category: 'Electronics',
        image: '/assets/Icons/JBLBlueHeaphones.png',
        price: 110.00,
        originalPrice: 140,
        rating: 4.7,
        reviews: 312,
        tags: ['headphones', 'microphone'],
        discount: 21
      },
      {
        _id: '4',
        name: 'DeepCool Air Cooler',
        category: 'Electronics',
        image: '/assets/Icons/BlackCooler.png',
        price: 80.00,
        originalPrice: 120,
        rating: 4.4,
        reviews: 89,
        tags: ['cooling', 'cpu'],
        discount: 33
      },
      {
        _id: '5',
        name: 'Antec Air Cooler',
        category: 'Electronics',
        image: '/assets/Icons/Cooler.png',
        price: 80.00,
        originalPrice: 100,
        rating: 4.5,
        reviews: 156,
        tags: ['cooling', 'cpu'],
        discount: 20
      },
      {
        _id: '6',
        name: 'Samsung Galaxy Black Phone',
        category: 'Electronics',
        image: '/assets/Icons/SamsungBlackPhone.png',
        price: 288.00,
        originalPrice: 320,
        rating: 4.6,
        reviews: 234,
        tags: ['phone', 'mobile'],
        discount: 10
      }
    ];
    
    this.electronicsProducts.set(electronicsData);
    this.isLoading.set(false);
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

  public addProductToCart(product: ElectronicProduct): void {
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
