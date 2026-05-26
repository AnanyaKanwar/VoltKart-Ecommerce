import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CheckoutComponent } from './checkout';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { vi } from 'vitest';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;
  let authService: any;
  let cartService: any;
  let router: any;
  let cdr: any;

  beforeEach(async () => {
    authService = { isLoggedIn: vi.fn(() => true) };
    cartService = {
      cartItems: vi.fn(() => [
        { _id: '1', price: 100, quantity: 2 },
        { _id: '2', price: 50, quantity: 1 }
      ]),
      getCartCount: vi.fn(() => 3),
      removeFromCart: vi.fn(),
      updateQuantity: vi.fn()
    };
    router = { navigate: vi.fn() };
    cdr = { detectChanges: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: CartService, useValue: cartService },
        { provide: Router, useValue: router },
        { provide: ChangeDetectorRef, useValue: cdr }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('calculates cart totals from cart items', () => {
    component.calculateTotal();

    expect(component.cartItemsCount).toBe(3);
    expect(component.cartTotal).toBe(250);
  });

  it('shows sign-in toast and redirects when user is not logged in', () => {
    vi.useFakeTimers();
    authService.isLoggedIn.mockReturnValue(false);

    component.ngOnInit();

    expect(component.showSignInToast).toBeTruthy();

    vi.advanceTimersByTime(2500);
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
    vi.useRealTimers();
  });

  it('blocks payment when cart is empty', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
    component.cartItemsCount = 0;

    component.proceedToPayment();

    expect(alertSpy).toHaveBeenCalledWith('Your cart is empty!');
    expect(router.navigate).not.toHaveBeenCalledWith(['/payment']);
  });

  it('navigates to payment when logged in and cart has items', () => {
    component.cartItemsCount = 2;

    component.proceedToPayment();

    expect(router.navigate).toHaveBeenCalledWith(['/payment']);
  });

  it('updates quantity only for positive values', () => {
    component.updateQuantity('1', 3);
    component.updateQuantity('1', 0);

    expect(cartService.updateQuantity).toHaveBeenCalledOnce();
    expect(cartService.updateQuantity).toHaveBeenCalledWith('1', 3);
  });

  it('removes item and recalculates totals', () => {
    const calculateSpy = vi.spyOn(component, 'calculateTotal');

    component.removeFromCart('1');

    expect(cartService.removeFromCart).toHaveBeenCalledWith('1');
    expect(calculateSpy).toHaveBeenCalled();
  });
});
