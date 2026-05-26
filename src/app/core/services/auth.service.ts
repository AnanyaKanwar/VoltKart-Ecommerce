import { Injectable, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, of } from 'rxjs';

interface User {
  _id?: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  address?: string;
  role?: string;
}

interface AuthResponse {
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:3000/api/auth';
  private tokenKey = 'authToken';
  private currentUserKey = 'currentUser';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  currentUser = signal<User | null>(null);

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.initializeUser();
  }

  private initializeUser(): void {
    if (isPlatformBrowser(this.platformId)) {
      const user = this.getStoredUser();
      this.currentUser.set(user);
      this.currentUserSubject.next(user);
    }
  }

  signup(userData: { name: string; email: string; password: string; confirmPassword: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, userData)
      .pipe(
        tap((response) => {
          if (response.success && response.data.token) {
            this.setToken(response.data.token);
            this.setStoredUser(response.data.user);
            this.currentUser.set(response.data.user);
            this.currentUserSubject.next(response.data.user);
          }
        }),
        catchError((error) => {
          console.error('Registration failed:', error);
          throw error;
        })
      );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, { email, password })
      .pipe(
        tap((response) => {
          if (response.success && response.data.token) {
            this.setToken(response.data.token);
            this.setStoredUser(response.data.user);
            this.currentUser.set(response.data.user);
            this.currentUserSubject.next(response.data.user);
          }
        }),
        catchError((error) => {
          console.error('Login failed:', error);
          throw error;
        })
      );
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.API_URL}/profile`);
  }

  logout(): Observable<any> {
    const token = this.getToken();

    if (!token) {
      this.clearAuth();
      return of({ success: true, message: 'Already logged out' });
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(`${this.API_URL}/logout`, {}, { headers })
      .pipe(
        tap(() => {
          this.clearAuth();
        }),
        catchError((error) => {
          this.clearAuth();
          console.error('Logout failed:', error);
          return of({});
        })
      );
  }

  private clearAuth(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.currentUserKey);
    }
    this.currentUser.set(null);
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem(this.tokenKey);
    }
    return false;
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  private setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, token);
    }
  }

  private getStoredUser(): User | null {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem(this.currentUserKey);
      return data ? JSON.parse(data) : null;
    }
    return null;
  }

  private setStoredUser(user: User): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    }
  }
}
