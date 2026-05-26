import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
  activeTab: 'dashboard' | 'products' | 'orders' | 'users' | 'analytics' = 'dashboard';

  totalProducts = 0;
  totalOrders = 0;
  totalUsers = 0;
  totalRevenue = 0;

  products: any[] = [];
  showAddProductForm = false;
  newProduct = {
    name: '',
    category: '',
    price: 0,
    originalPrice: 0,
    image: '',
    description: '',
    stock: 0
  };

  constructor(
    private authService: AuthService,
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  get currentUser() {
    return this.authService.currentUser;
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.productService.getProducts().subscribe({
      next: (products: any) => {
        this.products = products;
        this.totalProducts = products.length;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    });

    this.cartService.getCart().subscribe({
      next: (response: any) => {
        if (response?.data?.cart?.items) {
          this.totalOrders = response.data.cart.items.length;
          this.totalRevenue = response.data.cart.items.reduce((sum: number, item: any) => 
            sum + (item.productId?.price || 0) * item.quantity, 0);
        }
      },
      error: () => {}
    });

    this.totalUsers = 1;
  }

  switchTab(tab: 'dashboard' | 'products' | 'orders' | 'users' | 'analytics'): void {
    this.activeTab = tab;
  }

  addProduct(): void {
    if (!this.newProduct.name || !this.newProduct.category || this.newProduct.price <= 0) {
      alert('Please fill in all required fields');
      return;
    }

    alert('✅ Product added successfully (Feature in development)');

    this.newProduct = {
      name: '',
      category: '',
      price: 0,
      originalPrice: 0,
      image: '',
      description: '',
      stock: 0
    };
    this.showAddProductForm = false;
  }

  deleteProduct(productId: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      alert('✅ Product deleted successfully (Feature in development)');
    }
  }

  editProduct(product: any): void {
    alert('✅ Edit feature coming soon');
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (error: any) => {
        console.error('Logout error:', error);
        this.router.navigate(['/login']);
      }
    });
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}
