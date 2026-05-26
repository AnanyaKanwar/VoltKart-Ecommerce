import { ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { LoginComponent } from './login-user';
import { vi } from 'vitest';

const jasmine = {
  createSpyObj: <T>(_: string, methods: string[], props?: Record<string, unknown>) => {
    const obj: any = {};
    methods.forEach((method) => { obj[method] = vi.fn(); });
    if (props) Object.assign(obj, props);
    return obj as T;
  }
};

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let auth: any;
  let router: any;
  let cdr: any;

  beforeEach(async () => {
    auth = jasmine.createSpyObj<AuthService>('AuthService', ['login']);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    cdr = jasmine.createSpyObj<ChangeDetectorRef>('ChangeDetectorRef', ['detectChanges']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
        { provide: ChangeDetectorRef, useValue: cdr }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows validation error when email is empty', () => {
    component.email = '';
    component.password = 'password';

    component.login();

    expect(component.error).toBe('Please enter an email address');
  });

  it('shows validation error for malformed email', () => {
    component.email = 'invalid-email';
    component.password = 'password';

    component.login();

    expect(component.error).toBe('Please enter a valid email address');
  });

  it('redirects admin user to admin route after successful login', () => {
    vi.useFakeTimers();
    component.email = 'admin@test.com';
    component.password = 'password';
    auth.login.mockReturnValue(of({ success: true, data: { token: 'x', user: { role: 'admin' } } } as any));

    component.login();
    vi.advanceTimersByTime(1500);

    expect(router.navigate).toHaveBeenCalledWith(['/admin']);
    vi.useRealTimers();
  });

  it('redirects non-admin user to home after successful login', () => {
    vi.useFakeTimers();
    component.email = 'user@test.com';
    component.password = 'password';
    auth.login.mockReturnValue(of({ success: true, data: { token: 'x', user: { role: 'customer' } } } as any));

    component.login();
    vi.advanceTimersByTime(1500);

    expect(router.navigate).toHaveBeenCalledWith(['/']);
    vi.useRealTimers();
  });

  it('sets error from API response on failure', () => {
    component.email = 'user@test.com';
    component.password = 'bad';
    auth.login.mockReturnValue(throwError(() => ({ error: { message: 'Invalid credentials' } })));

    component.login();

    expect(component.error).toBe('Invalid credentials');
    expect(component.loading).toBeFalsy();
  });
});

