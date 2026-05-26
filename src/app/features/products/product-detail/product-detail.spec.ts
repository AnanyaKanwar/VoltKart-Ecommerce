import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { ProductDetailComponent } from './product-detail';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    {
      _id: '1',
      name: 'Phone',
      category: 'Electronics',
      price: 100,
      originalPrice: 120,
      colors: ['Black'],
      sizes: ['M'],
      specifications: { ram: '8GB' }
    },
    { _id: '2', name: 'Headphones', category: 'Electronics', price: 50 }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = {
      addToLiked: vi.fn(),
      removeFromLiked: vi.fn(),
      isLiked: vi.fn(() => false)
    };
    productService = {
      getAllProducts: vi.fn(() => of(products)),
      getProducts: vi.fn(() => of(products)),
      getProductById: vi.fn(() => of(products[0]))
    };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router },
        { provide: ActivatedRoute, useValue: { params: of({ id: '1' }) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads selected product and related products on init', () => {
    component.ngOnInit();

    expect(component.product?._id).toBe('1');
    expect(component.relatedProducts.length).toBe(1);
    expect(component.selectedColor).toBe('Black');
    expect(component.selectedSize).toBe('M');
    expect(component.isLoading).toBeFalsy();
  });

  it('handles product loading errors', () => {
    productService.getAllProducts.mockReturnValue(throwError(() => new Error('fail')));

    component.ngOnInit();

    expect(component.isLoading).toBeFalsy();
  });

  it('changes quantity but does not go below one', () => {
    component.quantity = 1;

    component.decreaseQuantity();
    expect(component.quantity).toBe(1);

    component.increaseQuantity();
    expect(component.quantity).toBe(2);
  });

  it('adds selected quantity to cart and resets quantity', () => {
    component.product = products[0] as any;
    component.quantity = 3;

    component.addToCart();

    expect(cartService.addToCart).toHaveBeenCalledTimes(3);
    expect(component.quantity).toBe(1);
  });

  it('toggles like based on current state', () => {
    component.product = products[0] as any;

    likeService.isLiked.mockReturnValue(false);
    component.toggleLike();
    expect(likeService.addToLiked).toHaveBeenCalled();

    likeService.isLiked.mockReturnValue(true);
    component.toggleLike();
    expect(likeService.removeFromLiked).toHaveBeenCalledWith('1');
  });

  it('returns safe values for missing product fields', () => {
    component.product = null;

    expect(component.getDiscountPercentage()).toBe(0);
    expect(component.getSpecificationKeys()).toEqual([]);
    expect(component.getRatingStars(undefined)).toEqual([]);
  });

  it('navigates to related routes', () => {
    component.goToProduct('2');
    component.goBack();

    expect(router.navigate).toHaveBeenCalledWith(['/product', '2']);
    expect(router.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('uses clipboard fallback in shareProduct when navigator.share is unavailable', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
    component.product = products[0] as any;

    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    });

    component.shareProduct();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalled();
    expect(alertSpy).toHaveBeenCalledWith('Product link copied to clipboard!');
  });
});
