import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-cart-panel',
  imports: [CommonModule],
  templateUrl: './cart-panel.html',
  styleUrl: './cart-panel.css',
})
export class CartPanel {
  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  proceedToCheckout(): void {
    if (!this.authService.isLoggedIn()) {
      this.cartService.loginRequired.set(true);
      return;
    }
    this.cartService.closeCart();
    this.router.navigate(['/checkout']);
  }

  goToLogin(): void {
    this.cartService.closeCart();
    this.router.navigate(['/auth/login']);
  }

  goToSignup(): void {
    this.cartService.closeCart();
    this.router.navigate(['/auth/signup']);
  }
}
