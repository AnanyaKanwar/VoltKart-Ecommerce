import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { Router } from '@angular/router';
import { AdminComponent } from './admin';
import { AuthService } from '../../core/services/auth.service';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';

describe('AdminComponent', () => {
  let component: AdminComponent;
  let fixture: ComponentFixture<AdminComponent>;
  let authService: any;
  let productService: any;
  let cartService: any;
  let router: any;

  beforeEach(async () => {
    authService = {
      currentUser: () => ({ name: 'Admin User', role: 'admin' }),
      logout: vi.fn(() => of({}))
    };
    productService = { getProducts: vi.fn(() => of([{ _id: '1', name: 'Phone', price: 100 } as any])) };
    cartService = {
      getCart: vi.fn(() =>
        of({
          data: {
            cart: {
              items: [{ productId: { price: 100 }, quantity: 2 }]
            }
          }
        })
      )
    };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [AdminComponent],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: ProductService, useValue: productService },
        { provide: CartService, useValue: cartService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads dashboard data on init', () => {
    component.ngOnInit();

    expect(productService.getProducts).toHaveBeenCalled();
    expect(cartService.getCart).toHaveBeenCalled();
    expect(component.totalProducts).toBe(1);
    expect(component.totalOrders).toBe(1);
    expect(component.totalRevenue).toBe(200);
  });

  it('handles product loading errors gracefully', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('fail')));

    component.loadDashboardData();

    expect(component.totalProducts).toBe(0);
  });

  it('prevents adding product when required fields are missing', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
    component.newProduct = { ...component.newProduct, name: '', category: '', price: 0 };

    component.addProduct();

    expect(alertSpy).toHaveBeenCalledWith('Please fill in all required fields');
  });

  it('adds product and resets form when form is valid', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
    component.showAddProductForm = true;
    component.newProduct = {
      name: 'New Product',
      category: 'Electronics',
      price: 10,
      originalPrice: 20,
      image: 'img.png',
      description: 'desc',
      stock: 3
    };

    component.addProduct();

    expect(alertSpy).toHaveBeenCalled();
    expect(component.showAddProductForm).toBeFalsy();
    expect(component.newProduct.name).toBe('');
  });

  it('navigates to login after successful logout', () => {
    component.logout();

    expect(authService.logout).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('returns expected status badge class', () => {
    expect(component.getStatusBadge('pending')).toContain('bg-yellow-100');
    expect(component.getStatusBadge('completed')).toContain('bg-green-100');
    expect(component.getStatusBadge('cancelled')).toContain('bg-red-100');
    expect(component.getStatusBadge('unknown')).toContain('bg-gray-100');
  });
});
