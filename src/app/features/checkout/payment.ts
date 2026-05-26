import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService, CartItem } from '../../core/services/cart.service';

@Component({
  standalone: true,
  selector: 'app-payment',
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class PaymentComponent implements OnInit {
  // Form data
  cardName = '';
  cardNumber = '';
  expiryDate = '';
  cvv = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  state = '';
  zipCode = '';

  // UI states
  isProcessing = false;
  paymentSuccess = false;
  paymentError = '';
  cartTotal = 0;
  totalAmount = 0;
  orderNumber = '';

  constructor(
    public auth: AuthService,
    public cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.calculateTotal();
    this.email = this.auth.currentUser()?.email || '';
  }

  calculateTotal(): void {
    const items = this.cartService.cartItems();
    this.cartTotal = items.reduce((total: number, item: CartItem) => {
      return total + (item.price * item.quantity);
    }, 0);
    const shipping = 10;
    const tax = this.cartTotal * 0.1;
    this.totalAmount = this.cartTotal + shipping + tax;
  }

  formatCardNumber(): void {
    this.cardNumber = this.cardNumber.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
  }

  formatExpiryDate(): void {
    this.expiryDate = this.expiryDate.replace(/\D/g, '');
    if (this.expiryDate.length >= 2) {
      this.expiryDate = this.expiryDate.slice(0, 2) + '/' + this.expiryDate.slice(2, 4);
    }
  }

  validateForm(): boolean {
    this.paymentError = '';

    if (!this.cardName.trim()) {
      this.paymentError = 'Cardholder name is required';
      return false;
    }

    if (!this.cardNumber.trim() || this.cardNumber.replace(/\s/g, '').length !== 16) {
      this.paymentError = 'Valid card number (16 digits) is required';
      return false;
    }

    if (!this.expiryDate.trim() || !this.expiryDate.includes('/')) {
      this.paymentError = 'Valid expiry date (MM/YY) is required';
      return false;
    }

    if (!this.cvv.trim() || this.cvv.length !== 3) {
      this.paymentError = 'Valid CVV (3 digits) is required';
      return false;
    }

    if (!this.email.trim()) {
      this.paymentError = 'Email is required';
      return false;
    }

    if (!this.phone.trim()) {
      this.paymentError = 'Phone number is required';
      return false;
    }

    if (!this.address.trim()) {
      this.paymentError = 'Address is required';
      return false;
    }

    if (!this.city.trim()) {
      this.paymentError = 'City is required';
      return false;
    }

    if (!this.state.trim()) {
      this.paymentError = 'State is required';
      return false;
    }

    if (!this.zipCode.trim()) {
      this.paymentError = 'ZIP code is required';
      return false;
    }

    return true;
  }

  processPayment(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isProcessing = true;

    // Simulate payment processing
    setTimeout(() => {
      this.isProcessing = false;
      this.paymentSuccess = true;
      this.orderNumber = 'ORD-' + Date.now();

      // Clear cart after successful payment
      this.cartService.cartItems.set([]);

      // Redirect to home after 3 seconds
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 3000);
    }, 2000);
  }

  goBack(): void {
    this.router.navigate(['/checkout']);
  }
}
