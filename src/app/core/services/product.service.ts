import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { ProductData } from '../models/product.model';

export interface ProductResponse {
  success: boolean;
  data: {
    products?: ProductData[];
    product?: ProductData;
    pagination?: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
    };
  };
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly API_URL = 'http://localhost:3000/api/products';
  private productsSubject = new BehaviorSubject<ProductData[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  private normalizeProduct(product: any): ProductData {
    return {
      ...product,
      id: product._id || product.id,
      category: typeof product.category === 'string' ? product.category : (product.category?.name || 'Uncategorized')
    };
  }

  public loadProducts(page: number = 1, limit: number = 100): void {
    this.getAllProductsFromBackend(page, limit)
      .subscribe({
        next: (products) => {
          this.productsSubject.next(products);
        },
        error: (error) => {
          console.error('Error loading products from backend:', error);
          this.productsSubject.next([]);
        }
      });
  }

  private getAllProductsFromBackend(page: number = 1, limit: number = 100): Observable<ProductData[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    return this.http.get<any>(`${this.API_URL}`, { params })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const products = Array.isArray(response.data) ? response.data : (response.data.products || []);
            return products.map((product: any) => this.normalizeProduct(product));
          }
          return [];
        }),
        catchError((error) => {
          console.error('Error fetching all products:', error);
          return throwError(() => error);
        })
      );
  }

  public getAllProducts(): Observable<ProductData[]> {
    return this.products$;
  }

  public getProductsSnapshot(): ProductData[] {
    return this.productsSubject.getValue();
  }

  public findProductInCache(productId: string): ProductData | undefined {
    return this.productsSubject.getValue().find((product: any) => {
      return product._id === productId || product.id === productId;
    });
  }

  public getProducts(): Observable<ProductData[]> {
    let params = new HttpParams()
      .set('limit', '100')
      .set('page', '1');

    return this.http.get<any>(`${this.API_URL}`, { params })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const products = Array.isArray(response.data) ? response.data : (response.data.products || []);
            const normalized = products.map((product: any) => this.normalizeProduct(product));
            this.productsSubject.next(normalized);
            return normalized;
          }
          return [];
        }),
        catchError((error) => {
          console.error('Error fetching all products:', error);
          return throwError(() => error);
        })
      );
  }

  public getProductsByCategory(category: string, page: number = 1, limit: number = 20): Observable<ProductData[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    return this.http.get<any>(`${this.API_URL}/category/${category}`, { params })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const products = Array.isArray(response.data) ? response.data : (response.data.products || []);
            return products.map((product: any) => this.normalizeProduct(product));
          }
          return [];
        }),
        catchError((error) => {
          console.error('Error fetching products by category:', error);
          return [];
        })
      );
  }

  public searchProducts(searchTerm: string, page: number = 1, limit: number = 20): Observable<ProductData[]> {
    let params = new HttpParams()
      .set('search', searchTerm)
      .set('page', page.toString())
      .set('limit', limit.toString());

    return this.http.get<any>(`${this.API_URL}`, { params })
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const products = Array.isArray(response.data) ? response.data : (response.data.products || []);
            return products.map((product: any) => this.normalizeProduct(product));
          }
          return [];
        }),
        catchError((error) => {
          console.error('Error searching products:', error);
          return [];
        })
      );
  }

  public getFeaturedProducts(): Observable<ProductData[]> {
    return this.http.get<any>(`${this.API_URL}/featured`)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const products = response.data.products || [];
            return products.map((product: any) => ({
              ...product,
              id: product._id || product.id
            }));
          }
          return [];
        }),
        catchError((error) => {
          console.error('Error fetching featured products:', error);
          return [];
        })
      );
  }

  public getProductById(id: string): Observable<ProductData | undefined> {
    return this.http.get<any>(`${this.API_URL}/${id}`)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const product = response.data.product;
            const normalized = {
              ...product,
              id: product._id || product.id
            };
            return this.normalizeProduct(normalized);
          }
          return undefined;
        }),
        catchError((error) => {
          console.error('Error fetching product:', error);
          return of(undefined);
        })
      );
  }

  public getProductsByTag(tag: string): Observable<ProductData[]> {
    return this.getAllProducts().pipe(
      map((products) =>
        products.filter((product: any) => {
          if (tag.toLowerCase() === 'featured' && product.isFeatured) return true;
          if (tag.toLowerCase() === 'new' && product.isNewProduct) return true;
          return false;
        })
      )
    );
  }

  public getNewProducts(): Observable<ProductData[]> {
    return this.getProductsByTag('new');
  }

  public getTopSellers(): Observable<ProductData[]> {
    return this.getProductsByTag('featured');
  }

  public getProductsSortedByPrice(limit?: number): Observable<ProductData[]> {
    return this.getAllProducts().pipe(
      map((products) => {
        const sorted = [...products].sort((a: any, b: any) => a.price - b.price);
        return limit ? sorted.slice(0, limit) : sorted;
      })
    );
  }

  public getProductsSortedByRating(limit?: number): Observable<ProductData[]> {
    return this.getAllProducts().pipe(
      map((products) => {
        const sorted = [...products].sort((a: any, b: any) => b.rating - a.rating);
        return limit ? sorted.slice(0, limit) : sorted;
      })
    );
  }

  public createProduct(productData: any): Observable<ProductData> {
    return this.http.post<any>(`${this.API_URL}`, productData)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const product = response.data.product;
            return {
              ...product,
              id: product._id || product.id
            };
          }
          throw new Error('Failed to create product');
        }),
        catchError((error) => {
          console.error('Error creating product:', error);
          throw error;
        })
      );
  }

  public updateProduct(id: string, productData: any): Observable<ProductData> {
    return this.http.put<any>(`${this.API_URL}/${id}`, productData)
      .pipe(
        map(response => {
          if (response.success && response.data) {
            const product = response.data.product;
            return {
              ...product,
              id: product._id || product.id
            };
          }
          throw new Error('Failed to update product');
        }),
        catchError((error) => {
          console.error('Error updating product:', error);
          throw error;
        })
      );
  }

  public deleteProduct(id: string): Observable<any> {
    return this.http.delete<any>(`${this.API_URL}/${id}`)
      .pipe(
        catchError((error) => {
          console.error('Error deleting product:', error);
          throw error;
        })
      );
  }
}
