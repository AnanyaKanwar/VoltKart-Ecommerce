import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ProductData } from '../models/product.model';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LikeService {
  private readonly API_URL = 'http://localhost:3000/api/wishlist';
  likedItems = signal<ProductData[]>([]);
  isLikeOpen = signal<boolean>(false);
  showLikeNotification = signal<boolean>(false);
  likeNotificationMessage = signal<string>('');
  loginRequired = signal<boolean>(false);

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => this.loadLikedItemsFromStorage(), 0);
    }
  }

  private loadLikedItemsFromStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof localStorage === 'undefined') return;
    
    try {
      const saved = localStorage.getItem('likedItems');
      if (saved) {
        this.likedItems.set(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load liked items from storage:', error);
    }
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');

    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  syncWithServer(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.getWishlist().subscribe({
        next: () => {},
        error: (error) => {
          if (error.status !== 401) {
            console.error('Error syncing wishlist:', error);
          }
        }
      });
    }
  }

  private saveLikedItems(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof localStorage === 'undefined') return;
    
    try {
      localStorage.setItem('likedItems', JSON.stringify(this.likedItems()));
    } catch (error) {
      console.error('Failed to save liked items:', error);
    }
  }

  getWishlist(): Observable<any> {
    const headers = this.getAuthHeaders();
    
    return this.http.get(`${this.API_URL}`, { headers })
      .pipe(
        tap((response: any) => {
          if (response.data.wishlist && response.data.wishlist.items) {
            const items = response.data.wishlist.items.map((item: any) => {
              const product = item.productId;
              return {
                ...product,
                _id: product._id || product.id
              };
            });
            this.likedItems.set(items);
            this.saveLikedItems();
          }
        }),
        catchError((error) => {
          if (error.status === 401) {
            return of(null);
          }
          console.error('Error fetching wishlist:', error);
          return of(null);
        })
      );
  }

  addToLiked(product: ProductData): void {
    const exists = this.likedItems().some(item => String(item._id) === String(product._id));
    
    if (exists) {
      this.showNotification('Already in your favorites');
      this.openLike();
      return;
    }

    if (!this.authService.isLoggedIn()) {
      this.loginRequired.set(true);
      const newLiked = [...this.likedItems(), product];
      this.likedItems.set(newLiked);
      this.saveLikedItems();
      this.showNotification(`${product.name} saved locally - please login to sync with server!`);
      this.openLike();
      return;
    }

    const headers = this.getAuthHeaders();

    const mongoId = product._id;

    const payload = {
      productId: mongoId
    };

    this.http.post(`${this.API_URL}/add`, payload, { headers }).subscribe({
      next: () => {
        const newLiked = [...this.likedItems(), product];
        this.likedItems.set(newLiked);
        this.saveLikedItems();
        this.openLike();
        this.showNotification(`${product.name} added to favorites!`);
      },
      error: (error) => {
        console.error('Error adding to wishlist:', error);
        if (error.status === 401) {
          this.loginRequired.set(true);
        }
        const newLiked = [...this.likedItems(), product];
        this.likedItems.set(newLiked);
        this.saveLikedItems();
        this.openLike();
        this.showNotification(`${product.name} added to favorites!`);
      }
    });
  }

  removeFromLiked(productId: string | number): void {
    const mongoId = productId;

    if (!this.authService.isLoggedIn()) {
      const filtered = this.likedItems().filter(item => String(item._id) !== String(mongoId));
      this.likedItems.set(filtered);
      this.saveLikedItems();
      this.showNotification('Removed from favorites');
      return;
    }

    const headers = this.getAuthHeaders();

    this.http.delete(`${this.API_URL}/remove/${mongoId}`, { headers }).subscribe({
      next: () => {
        const filtered = this.likedItems().filter(item => String(item._id) !== String(mongoId));
        this.likedItems.set(filtered);
        this.saveLikedItems();
        this.showNotification('Removed from favorites');
      },
      error: (error) => {
        console.error('Error removing from wishlist:', error);
        if (error.status === 401) {
          this.loginRequired.set(true);
        }
        const filtered = this.likedItems().filter(item => String(item._id) !== String(mongoId));
        this.likedItems.set(filtered);
        this.saveLikedItems();
        this.showNotification('Removed from favorites');
      }
    });
  }

  getLikedCount(): number {
    return this.likedItems().length;
  }

  getLikedTotal(): number {
    return this.likedItems().reduce((total, item) => {
      return total + item.price;
    }, 0);
  }

  openLike(): void {
    this.isLikeOpen.set(true);
  }

  closeLike(): void {
    this.isLikeOpen.set(false);
  }

  private showNotification(message: string): void {
    this.likeNotificationMessage.set(message);
    this.showLikeNotification.set(true);
    
    setTimeout(() => {
      this.showLikeNotification.set(false);
    }, 2500);
  }

  isLiked(productId: string | number): boolean {
    return this.likedItems().some(item => String(item._id) === String(productId));
  }
}
