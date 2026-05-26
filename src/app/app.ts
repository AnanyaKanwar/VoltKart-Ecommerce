import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/User/header/header';
import { Footer } from './layout/User/footer/footer';
import { CartPanel } from './shared/components/cart-panel/cart-panel';
import { LikePanel } from './shared/components/like-panel/like-panel';
import { CartService } from './core/services/cart.service';
import { LikeService } from './core/services/like.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, RouterOutlet, CartPanel, LikePanel, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('VoltKart');

  constructor(public cartService: CartService, public likeService: LikeService) {}
}

