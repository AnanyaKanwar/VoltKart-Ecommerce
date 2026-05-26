import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-shop',
  imports: [CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css'
})
export class ShopComponent {
  categories = [
    {
      name: 'Electronics',
      icon: '⚡',
      description: 'Latest gadgets and electronic devices',
      link: '/shop/electronics',
      image: '/main/electronicGadget/image1.png'
    },
    {
      name: 'Wearables',
      icon: '⌚',
      description: 'Smartwatches, fitness trackers, and more',
      link: '/shop/wearables',
      image: '/main/wearables/image1.png'
    },
    {
      name: 'Accessories',
      icon: '🔌',
      description: 'Cables, chargers, and accessories',
      link: '/shop/accessories',
      image: '/main/accessories/image1.png'
    }
  ];

  constructor(private router: Router) {}

  navigateToCategory(link: string): void {
    this.router.navigate([link]);
  }
}
