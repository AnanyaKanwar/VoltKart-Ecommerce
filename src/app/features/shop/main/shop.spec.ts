import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ShopComponent } from './shop';
import { vi } from 'vitest';

const jasmine = {
  createSpyObj: <T>(_: string, methods: string[], props?: Record<string, unknown>) => {
    const obj: any = {};
    methods.forEach((method) => { obj[method] = vi.fn(); });
    if (props) Object.assign(obj, props);
    return obj as T;
  }
};

describe('ShopComponent', () => {
  let component: ShopComponent;
  let fixture: ComponentFixture<ShopComponent>;
  let router: any;

  beforeEach(async () => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ShopComponent],
      providers: [{ provide: Router, useValue: router }]
    }).compileComponents();

    fixture = TestBed.createComponent(ShopComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('contains configured shop categories', () => {
    expect(component.categories.length).toBe(3);
    expect(component.categories.map((c) => c.name)).toEqual(['Electronics', 'Wearables', 'Accessories']);
  });

  it('navigates to selected category route', () => {
    component.navigateToCategory('/shop/electronics');
    expect(router.navigate).toHaveBeenCalledWith(['/shop/electronics']);
  });
});

