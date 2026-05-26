import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { PopularProductsComponent } from './popular-products';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('PopularProductsComponent', () => {
  let component: PopularProductsComponent;
  let fixture: ComponentFixture<PopularProductsComponent>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', tags: ['top-sellers'], price: 50, originalPrice: 100 },
    { _id: '2', tags: ['new'], price: 20, originalPrice: 30 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), removeFromLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PopularProductsComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PopularProductsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads only top-seller products', () => {
    component.loadPopularProducts();

    expect(component.products.length).toBe(1);
    expect(component.products[0]._id).toBe('1');
  });

  it('delegates liked checks and cart actions', () => {
    likeService.isLiked.mockReturnValue(true);

    expect(component.isLiked('1')).toBeTruthy();

    component.addToCart(products[0] as any);
    expect(cartService.addToCart).toHaveBeenCalledWith(products[0] as any);
  });

  it('navigates to product page', () => {
    component.viewProductDetail('p1');
    expect(router.navigate).toHaveBeenCalledWith(['/product', 'p1']);
  });
});
