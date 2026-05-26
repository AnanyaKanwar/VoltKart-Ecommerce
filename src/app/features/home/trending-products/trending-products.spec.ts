import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { TrendingProducts } from './trending-products';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('TrendingProducts', () => {
  let component: TrendingProducts;
  let fixture: ComponentFixture<TrendingProducts>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', name: 'A', tags: ['new'] },
    { _id: '2', name: 'B', tags: ['featured'] }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [TrendingProducts],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TrendingProducts);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads products and applies default filter', () => {
    component.loadProducts();

    expect((component as any).trendingProducts().length).toBe(2);
    expect((component as any).filteredProducts().length).toBe(1);
    expect((component as any).filteredProducts()[0]._id).toBe('1');
  });

  it('handles API error by clearing products', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('api')));

    component.loadProducts();

    expect((component as any).trendingProducts()).toEqual([]);
  });

  it('changes active filter and tab state', () => {
    (component as any).trendingProducts.set(products as any);

    component.filterProducts('featured');

    expect(component.isActiveTab('featured')).toBeTruthy();
    expect((component as any).filteredProducts()[0]._id).toBe('2');
  });

  it('delegates cart, like and detail navigation', () => {
    const product = products[0] as any;

    component.addProductToCart(product);
    component.addProductToLiked(product);
    component.goToProductDetail('1');

    expect(cartService.addToCart).toHaveBeenCalledWith(product, 1);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
