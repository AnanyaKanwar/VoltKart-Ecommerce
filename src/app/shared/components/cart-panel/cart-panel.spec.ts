import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { vi } from 'vitest';
import { CartPanel } from './cart-panel';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

describe('CartPanel', () => {
  let component: CartPanel;
  let fixture: ComponentFixture<CartPanel>;
  let router: any;
  let authService: any;
  let cartService: any;

  beforeEach(async () => {
    router = { navigate: vi.fn() };
    authService = { isLoggedIn: vi.fn(() => true) };
    cartService = {
      closeCart: vi.fn(),
      loginRequired: signal(false)
    };

    await TestBed.configureTestingModule({
      imports: [CartPanel],
      providers: [
        { provide: Router, useValue: router },
        { provide: AuthService, useValue: authService },
        { provide: CartService, useValue: cartService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CartPanel);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('marks login required when user is not logged in', () => {
    authService.isLoggedIn.mockReturnValue(false);

    component.proceedToCheckout();

    expect(cartService.loginRequired()).toBeTruthy();
    expect(cartService.closeCart).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('closes cart and navigates to checkout when logged in', () => {
    authService.isLoggedIn.mockReturnValue(true);

    component.proceedToCheckout();

    expect(cartService.closeCart).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/checkout']);
  });

  it('goes to login and closes cart', () => {
    component.goToLogin();

    expect(cartService.closeCart).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login']);
  });

  it('goes to signup and closes cart', () => {
    component.goToSignup();

    expect(cartService.closeCart).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/auth/signup']);
  });
});
