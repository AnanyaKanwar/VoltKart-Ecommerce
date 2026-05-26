import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { Home } from './features/home/home/home';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/admin/admin').then(m => m.AdminComponent)
    },
    {
        path: 'products',
        loadComponent: () => import('./features/products/all-products/all-products').then(m => m.AllProductsComponent)
    },
    {
        path: 'products/latest',
        loadComponent: () => import('./features/products/latest-products/latest-products').then(m => m.LatestProductsComponent)
    },
    {
        path: 'products/popular',
        loadComponent: () => import('./features/products/popular-products/popular-products').then(m => m.PopularProductsComponent)
    },
    {
        path: 'products/featured',
        loadComponent: () => import('./features/products/featured-products/featured-products').then(m => m.FeaturedProductsComponent)
    },
    {
        path: 'product/:id',
        loadComponent: () => import('./features/products/product-detail/product-detail').then(m => m.ProductDetailComponent)
    },
    {
  path: 'login',
  loadComponent: () => import('./features/auth/login/login-user/login-user').then(m => m.LoginComponent)
},
{
  path: 'signup',
  loadComponent: () => import('./features/auth/signup/signup-user/signup-user').then(m => m.SignupComponent)
},
{
  path: 'checkout',
  loadComponent: () => import('./features/checkout/checkout').then(m => m.CheckoutComponent)
},
{
  path: 'payment',
  loadComponent: () => import('./features/checkout/payment').then(m => m.PaymentComponent)
},
{
  path: 'shop',
  loadComponent: () => import('./features/shop/main/shop').then(m => m.ShopComponent)
},
{
  path: 'shop/electronics',
  loadComponent: () => import('./features/shop/electronics/electronics').then(m => m.ElectronicsComponent)
},
{
  path: 'shop/wearables',
  loadComponent: () => import('./features/shop/wearables/wearables').then(m => m.WearablesComponent)
},
{
  path: 'shop/accessories',
  loadComponent: () => import('./features/shop/accessories/accessories').then(m => m.AccessoriesComponent)
},
{
  path: '',
  canActivate: [authGuard],
  loadComponent: () => import('./features/home/home/home').then(m => m.Home)
}
];
