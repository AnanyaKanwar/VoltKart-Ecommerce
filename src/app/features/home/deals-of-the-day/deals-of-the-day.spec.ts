import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { DealsOfTheDay } from './deals-of-the-day';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('DealsOfTheDay', () => {
  let component: DealsOfTheDay;
  let fixture: ComponentFixture<DealsOfTheDay>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', name: 'A', tags: ['deals'], price: 50, originalPrice: 100, rating: 4.5 },
    { _id: '2', name: 'B', tags: ['new'], price: 30 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [DealsOfTheDay],
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DealsOfTheDay);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads only deal-tagged products', () => {
    component.loadDealProducts();

    expect((component as any).dealProducts().length).toBe(1);
    expect((component as any).dealProducts()[0]._id).toBe('1');
  });

  it('sets empty products on API error', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('api-error')));

    component.loadDealProducts();

    expect((component as any).dealProducts()).toEqual([]);
  });

  it('returns fallback star string for undefined rating', () => {
    expect(component.getStarRating(undefined)).toBe('☆☆☆☆☆');
  });

  it('delegates cart, like and navigation actions', () => {
    const product = products[0] as any;

    component.addProductToCart(product);
    component.addProductToLiked(product);
    component.goToProductDetail('1');

    expect(cartService.addToCart).toHaveBeenCalledWith(product, 1);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
