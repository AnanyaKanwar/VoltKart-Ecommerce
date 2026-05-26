import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { PaymentComponent } from './payment';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

describe('PaymentComponent', () => {
  let component: PaymentComponent;
  let fixture: ComponentFixture<PaymentComponent>;
  let authService: any;
  let cartService: any;
  let router: any;

  beforeEach(async () => {
    cartService = {
      cartItems: vi.fn(() => [
        { _id: '1', price: 100, quantity: 2 },
        { _id: '2', price: 50, quantity: 1 }
      ])
    };
    cartService.cartItems.set = vi.fn();

    authService = {
      isLoggedIn: vi.fn(() => true),
      currentUser: vi.fn(() => ({ email: 'user@test.com' }))
    };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PaymentComponent],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: CartService, useValue: cartService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('redirects to login when user is not authenticated', () => {
    authService.isLoggedIn.mockReturnValue(false);

    component.ngOnInit();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('calculates total amount with shipping and tax', () => {
    component.calculateTotal();

    expect(component.cartTotal).toBe(250);
    expect(component.totalAmount).toBe(285);
  });

  it('formats card number in 4-digit groups', () => {
    component.cardNumber = '4111111111111111';

    component.formatCardNumber();

    expect(component.cardNumber).toBe('4111 1111 1111 1111');
  });

  it('formats expiry date to MM/YY', () => {
    component.expiryDate = '1227x';

    component.formatExpiryDate();

    expect(component.expiryDate).toBe('12/27');
  });

  it('returns validation error for missing cardholder name', () => {
    component.cardName = ' ';

    const valid = component.validateForm();

    expect(valid).toBeFalsy();
    expect(component.paymentError).toBe('Cardholder name is required');
  });

  it('processes payment, clears cart and redirects on success', () => {
    vi.useFakeTimers();
    component.cardName = 'User';
    component.cardNumber = '4111 1111 1111 1111';
    component.expiryDate = '12/27';
    component.cvv = '123';
    component.email = 'u@test.com';
    component.phone = '1234567890';
    component.address = 'A';
    component.city = 'C';
    component.state = 'S';
    component.zipCode = '10001';

    component.processPayment();
    expect(component.isProcessing).toBeTruthy();

    vi.advanceTimersByTime(2000);
    expect(component.isProcessing).toBeFalsy();
    expect(component.paymentSuccess).toBeTruthy();
    expect(cartService.cartItems.set).toHaveBeenCalledWith([]);

    vi.advanceTimersByTime(3000);
    expect(router.navigate).toHaveBeenCalledWith(['/']);
    vi.useRealTimers();
  });

  it('does not process payment for invalid forms', () => {
    vi.spyOn(component, 'validateForm').mockReturnValue(false);

    component.processPayment();

    expect(component.isProcessing).toBeFalsy();
  });

  it('navigates back to checkout', () => {
    component.goBack();
    expect(router.navigate).toHaveBeenCalledWith(['/checkout']);
  });
});
