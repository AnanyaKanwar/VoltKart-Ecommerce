import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { WearablesComponent } from './wearables';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

describe('WearablesComponent', () => {
  let component: WearablesComponent;
  let fixture: ComponentFixture<WearablesComponent>;
  let cartService: any;
  let likeService: any;
  let router: any;

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { isLiked: vi.fn(() => false), removeFromLiked: vi.fn(), addToLiked: vi.fn() };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [WearablesComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WearablesComponent);
    component = fixture.componentInstance;
    component.ngOnInit();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads products on init', () => {
    expect(component.products.length).toBe(6);
    expect(component.filteredProducts.length).toBe(6);
  });

  it('filters products based on selected tag', () => {
    component.filterProducts('audio');

    expect(component.selectedFilter).toBe('audio');
    expect(component.filteredProducts.every((p) => p.tags.includes('audio'))).toBeTruthy();
  });

  it('resets filtered products for all filter', () => {
    component.filterProducts('all');
    expect(component.filteredProducts).toEqual(component.products);
  });

  it('adds to cart and toggles like', () => {
    const product = component.products[0];

    component.addToCart(product);
    expect(cartService.addToCart).toHaveBeenCalledWith(product);

    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(product);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);
  });

  it('opens and closes detail modal', () => {
    const product = component.products[0];

    component.openDetailModal(product);
    expect(component.showDetailModal).toBeTruthy();

    component.closeDetailModal();
    expect(component.showDetailModal).toBeFalsy();
    expect(component.selectedProduct).toBeNull();
  });

  it('navigates to selected product detail', () => {
    component.viewProductDetail({ id: '1' });
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
