import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService, CartItem } from '../../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-checkout',
  imports: [CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent implements OnInit {
  showSignInToast = false;
  cartTotal = 0;
  cartItemsCount = 0;

  constructor(
    public auth: AuthService,
    public cartService: CartService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Check if user is logged in
    if (!this.auth.isLoggedIn()) {
      this.showSignInToast = true;
      this.cdr.detectChanges();
      
      // Redirect to login after 2.5 seconds
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2500);
    }

    // Calculate cart total
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.cartItemsCount = this.cartService.getCartCount();
    const items = this.cartService.cartItems();
    this.cartTotal = items.reduce((total: number, item: CartItem) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  proceedToPayment(): void {
    if (!this.auth.isLoggedIn()) {
      this.showSignInToast = true;
      this.cdr.detectChanges();
      
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2500);
      return;
    }

    if (this.cartItemsCount === 0) {
      alert('Your cart is empty!');
      return;
    }

    this.router.navigate(['/payment']);
  }

  removeFromCart(productId: string): void {
    this.cartService.removeFromCart(productId);
    this.calculateTotal();
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity > 0) {
      this.cartService.updateQuantity(productId, quantity);
      this.calculateTotal();
    }
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}
