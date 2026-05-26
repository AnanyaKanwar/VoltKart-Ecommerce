import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { ElectronicsComponent } from './electronics';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

describe('ElectronicsComponent', () => {
  let component: ElectronicsComponent;
  let fixture: ComponentFixture<ElectronicsComponent>;
  let cartService: any;
  let likeService: any;
  let router: any;

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { isLiked: vi.fn(() => false), removeFromLiked: vi.fn(), addToLiked: vi.fn() };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [ElectronicsComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ElectronicsComponent);
    component = fixture.componentInstance;
    component.ngOnInit();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads initial product collection', () => {
    expect(component.products.length).toBeGreaterThan(0);
    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('filters by selected tags and all', () => {
    component.filterProducts('gaming');
    expect(component.filteredProducts.every((p) => p.tags.includes('gaming'))).toBeTruthy();

    component.filterProducts('all');
    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('delegates cart and like actions', () => {
    const product = component.products[0];

    component.addToCart(product);
    expect(cartService.addToCart).toHaveBeenCalledWith(product);

    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(product);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);

    likeService.isLiked.mockReturnValue(true);
    component.toggleLike(product);
    expect(likeService.removeFromLiked).toHaveBeenCalledWith(product.id);
  });

  it('supports modal open and close state transitions', () => {
    const product = component.products[0];

    component.openDetailModal(product);
    expect(component.showDetailModal).toBeTruthy();
    expect(component.selectedProduct).toBe(product);

    component.closeDetailModal();
    expect(component.showDetailModal).toBeFalsy();
    expect(component.selectedProduct).toBeNull();
  });

  it('navigates to product detail', () => {
    component.viewProductDetail({ id: '99' });
    expect(router.navigate).toHaveBeenCalledWith(['/product', '99']);
  });
});
