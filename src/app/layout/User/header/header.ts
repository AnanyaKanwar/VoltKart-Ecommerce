import { Component, AfterViewInit, PLATFORM_ID, Inject, computed } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
})
export class Header implements AfterViewInit {
  showAccountMenu = false;
  showMobileMenu = false;
  readonly isLoggedIn = computed(() => !!this.auth.currentUser());
  readonly currentUserName = computed(() => this.auth.currentUser()?.name || 'User');

  constructor(
    public cartService: CartService,
    public likeService: LikeService,
    public auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setupCartIconListener();
    this.setupLikeIconListener();
  }

  private setupCartIconListener(): void {
    const cartIconWrapper = document.getElementById('cart-icon-wrapper');
    if (cartIconWrapper) {
      cartIconWrapper.addEventListener('click', () => {
        this.cartService.openCart();
      });
    }
  }

  private setupLikeIconListener(): void {
    const likeIconWrapper = document.getElementById('like-icon-wrapper');
    if (likeIconWrapper) {
      likeIconWrapper.addEventListener('click', () => {
        this.likeService.openLike();
      });
    }
  }

  logout(): void {
    this.showAccountMenu = false;
    this.auth.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout error:', error);
        // Force clear auth and navigate even if API fails
        this.router.navigate(['/login']);
      }
    });
  }

  toggleAccountMenu(): void {
    this.showAccountMenu = !this.showAccountMenu;
  }

  toggleMobileMenu(): void {
    this.showMobileMenu = !this.showMobileMenu;
  }

  closeMobileMenu(): void {
    this.showMobileMenu = false;
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToSignup(): void {
    this.router.navigate(['/signup']);
  }
}
