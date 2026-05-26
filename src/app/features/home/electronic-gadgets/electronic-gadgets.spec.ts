import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { ElectronicGadgets } from './electronic-gadgets';
import { CartService } from '../../../core/services/cart.service';
import { LikeService } from '../../../core/services/like.service';

describe('ElectronicGadgets', () => {
  let component: ElectronicGadgets;
  let fixture: ComponentFixture<ElectronicGadgets>;
  let cartService: any;
  let likeService: any;
  let router: any;

  beforeEach(async () => {
    cartService = { addToCart: vi.fn() };
    likeService = { addToLiked: vi.fn(), isLiked: vi.fn(() => false) };
    router = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [ElectronicGadgets],
      providers: [
        { provide: CartService, useValue: cartService },
        { provide: LikeService, useValue: likeService },
        { provide: Router, useValue: router }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ElectronicGadgets);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads electronics and clears loading state', () => {
    component.loadElectronics();

    expect((component as any).electronicsProducts().length).toBeGreaterThan(0);
    expect(component.isLoading()).toBeFalsy();
  });

  it('returns fallback stars for missing rating', () => {
    expect(component.getStarRating(undefined)).toBe('☆☆☆☆☆');
  });

  it('delegates cart, like and detail navigation', () => {
    const product = { _id: '1', name: 'X' } as any;

    component.addProductToCart(product);
    component.addProductToLiked(product);
    component.goToProductDetail('1');

    expect(cartService.addToCart).toHaveBeenCalledWith(product, 1);
    expect(likeService.addToLiked).toHaveBeenCalledWith(product);
    expect(router.navigate).toHaveBeenCalledWith(['/product', '1']);
  });
});
