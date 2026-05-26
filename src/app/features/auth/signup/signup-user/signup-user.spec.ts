import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { SignupComponent } from './signup-user';
import { vi } from 'vitest';

const jasmine = {
  createSpyObj: <T>(_: string, methods: string[], props?: Record<string, unknown>) => {
    const obj: any = {};
    methods.forEach((method) => { obj[method] = vi.fn(); });
    if (props) Object.assign(obj, props);
    return obj as T;
  }
};

describe('SignupComponent', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;
  let auth: any;
  let router: any;
  let cdr: any;

  beforeEach(async () => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['signup']);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    cdr = jasmine.createSpyObj<ChangeDetectorRef>('ChangeDetectorRef', ['detectChanges']);

    await TestBed.configureTestingModule({
      imports: [SignupComponent],
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
        { provide: ChangeDetectorRef, useValue: cdr }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('validates minimum name length', () => {
    component.name = 'A';
    component.email = 'a@test.com';
    component.password = 'abcdef';
    component.confirmPassword = 'abcdef';

    component.signup();

    expect(component.error).toBe('Name must be at least 2 characters');
  });

  it('validates password mismatch', () => {
    component.name = 'Alice';
    component.email = 'a@test.com';
    component.password = 'abcdef';
    component.confirmPassword = 'abcdeg';

    component.signup();

    expect(component.error).toBe('Passwords do not match');
  });

  it('navigates to home after successful signup', () => {
    vi.useFakeTimers();
    component.name = 'Alice';
    component.email = 'a@test.com';
    component.password = 'abcdef';
    component.confirmPassword = 'abcdef';
    auth.signup.mockReturnValue(of({ success: true, data: { token: 'x', user: { name: 'Alice' } } } as any));

    component.signup();
    vi.advanceTimersByTime(1500);

    expect(component.showSuccessToast).toBeTruthy();
    expect(router.navigate).toHaveBeenCalledWith(['/']);
    vi.useRealTimers();
  });

  it('sets API error message and loading state on signup error', () => {
    component.name = 'Alice';
    component.email = 'a@test.com';
    component.password = 'abcdef';
    component.confirmPassword = 'abcdef';
    auth.signup.mockReturnValue(throwError(() => ({ error: { message: 'Email already exists' } })));

    component.signup();

    expect(component.error).toBe('Email already exists');
    expect(component.loading).toBeFalsy();
  });

  it('navigates to login page', () => {
    component.goToLogin();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});

