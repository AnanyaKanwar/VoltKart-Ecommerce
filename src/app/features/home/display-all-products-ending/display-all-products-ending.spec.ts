import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { DisplayAllProductsEnding } from './display-all-products-ending';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('DisplayAllProductsEnding', () => {
  let component: DisplayAllProductsEnding;
  let fixture: ComponentFixture<DisplayAllProductsEnding>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = Array.from({ length: 9 }).map((_, i) => ({
    _id: String(i + 1),
    name: `P${i + 1}`,
    category: 'Electronics',
    image: 'x.png',
    price: 10,
    rating: 4,
    reviews: 1
  })) as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [DisplayAllProductsEnding],
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayAllProductsEnding);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads products and splits them into three sidebar groups', () => {
    component.loadProductsFromBackend();

    const sidebarProducts = (component as any).sidebarProducts;
    expect(sidebarProducts.discount.length).toBe(3);
    expect(sidebarProducts.featured.length).toBe(3);
    expect(sidebarProducts.selling.length).toBe(3);
    expect(component.isLoading).toBeFalsy();
  });

  it('clears loading state on API error', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('api')));

    component.loadProductsFromBackend();

    expect(component.isLoading).toBeFalsy();
  });

  it('finds product by id across groups', () => {
    component.loadProductsFromBackend();

    const found = (component as any).findProductById('1');
    const missing = (component as any).findProductById('missing');

    expect(found._id).toBe('1');
    expect(missing).toBeUndefined();
  });
});
