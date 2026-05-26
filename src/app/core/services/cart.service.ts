import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ProductData } from '../models/product.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from './auth.service';

export interface CartItem extends ProductData {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly API_URL = 'http://localhost:3000/api/cart';
  cartItems = signal<CartItem[]>([]);
  isCartOpen = signal(false);
  showNotification = signal(false);
  notificationMessage = signal('');
  loginRequired = signal(false);
  private readonly STORAGE_KEY = 'voltKart_cart';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    try {
      const savedCart = localStorage.getItem(this.STORAGE_KEY);
      if (savedCart) {
        const cartItems = JSON.parse(savedCart);
        this.cartItems.set(cartItems);
      }
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    }
  }

  private saveCartToStorage(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cartItems()));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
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

  addToCart(product: ProductData, quantity: number = 1): void {
    if (!this.authService.isLoggedIn()) {
      this.loginRequired.set(true);
      const existingItem = this.cartItems().find(item => item._id === product._id);
      if (existingItem) {
        const updatedItems = this.cartItems().map(item =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        this.cartItems.set(updatedItems);
      } else {
        this.cartItems.set([...this.cartItems(), { ...product, quantity }]);
      }
      this.saveCartToStorage();
      this.showAddedNotification(`${product.name} saved locally - please login to sync with server!`);
      return;
    }

    const headers = this.getAuthHeaders();

    const mongoId = product._id;

    const payload = {
      productId: mongoId,
      quantity
    };

    this.http.post(`${this.API_URL}/add`, payload, { headers }).subscribe({
      next: (response: any) => {
        const existingItem = this.cartItems().find(item => item._id === mongoId);
        
        if (existingItem) {
          const updatedItems = this.cartItems().map(item =>
            item._id === mongoId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          this.cartItems.set(updatedItems);
        } else {
          this.cartItems.set([...this.cartItems(), { ...product, quantity }]);
        }

        this.saveCartToStorage();
        this.openCart();
        this.showAddedNotification(`${product.name} added to cart!`);
      },
      error: (error) => {
        console.error('Error adding to cart:', error);
        if (error.status === 401) {
          this.loginRequired.set(true);
        }
        const existingItem = this.cartItems().find(item => item._id === mongoId);
        if (existingItem) {
          const updatedItems = this.cartItems().map(item =>
            item._id === mongoId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
          this.cartItems.set(updatedItems);
        } else {
          this.cartItems.set([...this.cartItems(), { ...product, quantity }]);
        }
        this.saveCartToStorage();
        this.openCart();
        this.showAddedNotification(`${product.name} added to cart!`);
      }
    });
  }

  getCart(): Observable<any> {
    const headers = this.getAuthHeaders();

    return this.http.get(`${this.API_URL}`, { headers })
      .pipe(
        tap((response: any) => {
          if (response.data.cart && response.data.cart.items) {
            const cartItems = response.data.cart.items.map((item: any) => {
              const product = item.productId;
              return {
                ...product,
                quantity: item.quantity
              };
            });
            this.cartItems.set(cartItems);
            this.saveCartToStorage();
          }
        }),
        catchError((error) => {
          if (error.status === 401) {
            return of(null);
          }
          console.error('Error fetching cart:', error);
          return of(null);
        })
      );
  }

  removeFromCart(productId: string): void {
    const mongoId = productId;

    if (!this.authService.isLoggedIn()) {
      this.cartItems.set(
        this.cartItems().filter(item => item._id !== mongoId)
      );
      this.saveCartToStorage();
      return;
    }

    const headers = this.getAuthHeaders();

    this.http.delete(`${this.API_URL}/remove/${mongoId}`, { headers }).subscribe({
      next: () => {
        this.cartItems.set(
          this.cartItems().filter(item => item._id !== mongoId)
        );
        this.saveCartToStorage();
        this.showAddedNotification('Item removed from cart');
      },
      error: (error) => {
        console.error('Error removing from cart:', error);
        if (error.status === 401) {
          this.loginRequired.set(true);
        }
        this.cartItems.set(
          this.cartItems().filter(item => item._id !== mongoId)
        );
        this.saveCartToStorage();
      }
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const mongoId = productId;

    if (!this.authService.isLoggedIn()) {
      const updatedItems = this.cartItems().map(item =>
        item._id === mongoId ? { ...item, quantity } : item
      );
      this.cartItems.set(updatedItems);
      this.saveCartToStorage();
      return;
    }

    const headers = this.getAuthHeaders();

    this.http.put(`${this.API_URL}/update/${mongoId}`, { quantity }, { headers }).subscribe({
      next: () => {
        const updatedItems = this.cartItems().map(item =>
          item._id === mongoId ? { ...item, quantity } : item
        );
        this.cartItems.set(updatedItems);
        this.saveCartToStorage();
      },
      error: (error) => {
        console.error('Error updating cart:', error);
        if (error.status === 401) {
          this.loginRequired.set(true);
        }
        const updatedItems = this.cartItems().map(item =>
          item._id === mongoId ? { ...item, quantity } : item
        );
        this.cartItems.set(updatedItems);
        this.saveCartToStorage();
      }
    });
  }

  getCartTotal(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  getCartCount(): number {
    return this.cartItems().reduce((count, item) => count + item.quantity, 0);
  }

  openCart(): void {
    this.isCartOpen.set(true);
  }

  closeCart(): void {
    this.isCartOpen.set(false);
  }

  private showAddedNotification(message: string): void {
    this.notificationMessage.set(message);
    this.showNotification.set(true);
    setTimeout(() => {
      this.showNotification.set(false);
    }, 3000);
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.saveCartToStorage();
  }
}
