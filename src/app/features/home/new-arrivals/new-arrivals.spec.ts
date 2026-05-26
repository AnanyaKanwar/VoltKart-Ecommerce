import { PLATFORM_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { NewArrivals } from './new-arrivals';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('NewArrivals', () => {
  let component: NewArrivals;
  let fixture: ComponentFixture<NewArrivals>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', name: 'A', tags: ['new'], rating: 4 },
    { _id: '2', name: 'B', tags: ['featured'], rating: 3 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [NewArrivals],
      providers: [
        { provide: PLATFORM_ID, useValue: 'server' },
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NewArrivals);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads products tagged as new', () => {
    component.loadNewArrivals();

    expect((component as any).newArrivalProducts().length).toBe(1);
    expect((component as any).newArrivalProducts()[0]._id).toBe('1');
  });

  it('sets empty list on API error', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('api')));

    component.loadNewArrivals();

    expect((component as any).newArrivalProducts()).toEqual([]);
  });

  it('returns fallback stars for missing ratings', () => {
    expect((component as any).getStarRating(undefined)).toBe('☆☆☆☆☆');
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
