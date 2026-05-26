import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID, signal } from '@angular/core';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { Header } from './header';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { AuthService } from '../../../core/services/auth.service';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let router: any;
  let cartService: any;
  let likeService: any;
  let authService: any;

  beforeEach(async () => {
    router = { navigate: vi.fn() };
    cartService = { openCart: vi.fn(), isCartOpen: signal(false) };
    likeService = { openLike: vi.fn(), isLikeOpen: signal(false) };
    authService = { logout: vi.fn(() => of({})), currentUser: signal(null) };

    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        { provide: Router, useValue: router },
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: AuthService, useValue: authService },
        { provide: PLATFORM_ID, useValue: 'server' }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('toggles account menu', () => {
    component.toggleAccountMenu();
    expect(component.showAccountMenu).toBeTruthy();

    component.toggleAccountMenu();
    expect(component.showAccountMenu).toBeFalsy();
  });

  it('toggles and closes mobile menu', () => {
    component.toggleMobileMenu();
    expect(component.showMobileMenu).toBeTruthy();

    component.closeMobileMenu();
    expect(component.showMobileMenu).toBeFalsy();
  });

  it('navigates to login and signup pages', () => {
    component.goToLogin();
    component.goToSignup();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
    expect(router.navigate).toHaveBeenCalledWith(['/signup']);
  });

  it('logs out and navigates to login', () => {
    component.showAccountMenu = true;

    component.logout();

    expect(component.showAccountMenu).toBeFalsy();
    expect(authService.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('navigates to login even when logout API fails', () => {
    authService.logout.mockReturnValue(throwError(() => new Error('logout-fail')));

    component.logout();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});
