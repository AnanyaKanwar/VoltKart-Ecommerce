import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { FeaturedProductsComponent } from './featured-products';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('FeaturedProductsComponent', () => {
  let component: FeaturedProductsComponent;
  let fixture: ComponentFixture<FeaturedProductsComponent>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', tags: ['featured'], price: 10, originalPrice: 20 },
    { _id: '2', tags: ['new'], price: 20, originalPrice: 30 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), removeFromLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [FeaturedProductsComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedProductsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters featured products on load', () => {
    component.loadFeaturedProducts();
    expect(component.products.length).toBe(1);
    expect(component.products[0]._id).toBe('1');
  });

  it('handles product API failure', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('nope')));

    component.loadFeaturedProducts();

    expect(component.products).toEqual([]);
  });

  it('handles like toggle', () => {
    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(products[0] as any);
    expect(likeService.addToLiked).toHaveBeenCalled();

    likeService.isLiked.mockReturnValue(true);
    component.toggleLike(products[0] as any);
    expect(likeService.removeFromLiked).toHaveBeenCalledWith('1');
  });

  it('navigates to product detail', () => {
    component.viewProductDetail('1');
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
