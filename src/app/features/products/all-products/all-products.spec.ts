import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { AllProductsComponent } from './all-products';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';
import { ProductService } from '../../../core/services/product.service';

describe('AllProductsComponent', () => {
  let component: AllProductsComponent;
  let fixture: ComponentFixture<AllProductsComponent>;
  let cartService: any;
  let likeService: any;
  let productService: any;
  let router: any;

  const products = [
    { _id: '1', category: 'Electronics', price: 80, originalPrice: 100, tags: ['featured'] },
    { _id: '2', category: 'Accessories', price: 40, tags: ['new'] },
    { _id: '3', category: 'Electronics', price: 20, originalPrice: 40, tags: ['deals'] }
  ] as any[];

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), removeFromLiked: vi.fn(), isLiked: vi.fn(() => false) };
    productService = { getProducts: vi.fn(() => of(products)) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [AllProductsComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: ProductService, useValue: productService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AllProductsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads and groups products by category', () => {
    component.loadAllProducts();

    expect(component.products.length).toBe(3);
    expect(component.groupedProducts['Electronics'].length).toBe(2);
    expect(component.groupedProducts['Accessories'].length).toBe(1);
  });

  it('handles load errors by resetting products', () => {
    productService.getProducts.mockReturnValue(throwError(() => new Error('api fail')));

    component.loadAllProducts();

    expect(component.products).toEqual([]);
    expect(component.groupedProducts).toEqual({});
  });

  it('returns categories from grouped products', () => {
    component.products = products as any;
    component.groupProductsByCategory();

    expect(component.getCategories()).toEqual(['Electronics', 'Accessories']);
  });

  it('adds a product to cart', () => {
    component.addToCart(products[0] as any);
    expect(cartService.addToCart).toHaveBeenCalledWith(products[0] as any);
  });

  it('likes/unlikes products through like service', () => {
    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(products[0] as any);
    expect(likeService.addToLiked).toHaveBeenCalledWith(products[0] as any);

    likeService.isLiked.mockReturnValue(true);
    component.toggleLike(products[0] as any);
    expect(likeService.removeFromLiked).toHaveBeenCalledWith('1');
  });

  it('returns zero discount when original price is missing', () => {
    expect(component.getDiscountPercentage(undefined, 50)).toBe(0);
  });

  it('navigates to product detail', () => {
    component.viewProductDetail('42');
    expect(router.navigate).toHaveBeenCalledWith(['/product', '42']);
  });
});
