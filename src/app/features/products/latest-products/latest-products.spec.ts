import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { LatestProductsComponent } from './latest-products';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('LatestProductsComponent', () => {
  let component: LatestProductsComponent;
  let fixture: ComponentFixture<LatestProductsComponent>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', tags: ['new'], price: 100, originalPrice: 120 },
    { _id: '2', tags: ['featured'], price: 90, originalPrice: 100 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), removeFromLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [LatestProductsComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LatestProductsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads only products tagged as new', () => {
    component.loadLatestProducts();

    expect(component.products.length).toBe(1);
    expect(component.products[0]._id).toBe('1');
  });

  it('calculates discount percentage', () => {
    expect(component.getDiscountPercentage(200, 150)).toBe(25);
    expect(component.getDiscountPercentage(undefined, 150)).toBe(0);
  });

  it('delegates cart and like interactions', () => {
    component.addToCart(products[0] as any);
    expect(cartService.addToCart).toHaveBeenCalledWith(products[0] as any);

    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(products[0] as any);
    expect(likeService.addToLiked).toHaveBeenCalled();
  });

  it('navigates to product route', () => {
    component.viewProductDetail('abc');
    expect(router.navigate).toHaveBeenCalledWith(['/product', 'abc']);
  });
});
