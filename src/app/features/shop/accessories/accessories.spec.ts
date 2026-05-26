import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { AccessoriesComponent } from './accessories';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

describe('AccessoriesComponent', () => {
  let component: AccessoriesComponent;
  let fixture: ComponentFixture<AccessoriesComponent>;
  let cartService: any;
  let likeService: any;
  let router: any;

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = {
      isLiked: vi.fn(() => false),
      removeFromLiked: vi.fn(),
      addToLiked: vi.fn()
    };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [AccessoriesComponent],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AccessoriesComponent);
    component = fixture.componentInstance;
    component.ngOnInit();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads initial products and filtered list', () => {
    expect(component.products.length).toBeGreaterThan(0);
    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('filters by tag and supports all filter', () => {
    component.filterProducts('bundle');
    expect(component.selectedFilter).toBe('bundle');
    expect(component.filteredProducts.every((p) => p.tags.includes('bundle'))).toBeTruthy();

    component.filterProducts('all');
    expect(component.filteredProducts.length).toBe(component.products.length);
  });

  it('toggles like state correctly', () => {
    const product = component.products[0];

    likeService.isLiked.mockReturnValue(false);
    component.toggleLike(product);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);

    likeService.isLiked.mockReturnValue(true);
    component.toggleLike(product);
    expect(likeService.removeFromLiked).toHaveBeenCalledWith(product.id);
  });

  it('opens and closes modal while managing body overflow', () => {
    const product = component.products[0];

    component.openDetailModal(product);
    expect(component.selectedProduct).toEqual(product);
    expect(component.showDetailModal).toBeTruthy();
    expect(document.body.style.overflow).toBe('hidden');

    component.closeDetailModal();
    expect(component.selectedProduct).toBeNull();
    expect(component.showDetailModal).toBeFalsy();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('adds from modal and closes modal', () => {
    const closeSpy = vi.spyOn(component, 'closeDetailModal');
    const product = component.products[0];

    component.addToCartFromModal(product);

    expect(cartService.addToCart).toHaveBeenCalledWith(product);
    expect(closeSpy).toHaveBeenCalled();
  });

  it('navigates to product detail page', () => {
    component.viewProductDetail({ id: '1' });
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
