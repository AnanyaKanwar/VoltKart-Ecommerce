import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const isProtectedRoute = this.isProtectedRoute(request.url);

    if (isProtectedRoute && isPlatformBrowser(this.platformId)) {
      let token = this.authService.getToken();

      if (!token) {
        token = localStorage.getItem('authToken');
      }

      if (token) {
        request = request.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        return throwError(() => error);
      })
    );
  }

  private isProtectedRoute(url: string): boolean {
    const protectedRoutes = [
      '/api/cart',
      '/api/wishlist',
      '/api/orders',
      '/api/users',
      '/api/auth/profile',
      '/api/auth/logout'
    ];
    
    return protectedRoutes.some(route => url.includes(route));
  }
}
