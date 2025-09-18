import { Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.HomeComponent),
    loadChildren: () =>
      import('./home.routes').then(m => m.HOME_ROUTES),
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./components/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./components/auth/signup/signup.component').then(m => m.SignupComponent),
    providers: [provideHttpClient()]
  },

  // Admin Lazy Routes
  {
    path: 'admin',
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./Backend/admin/admin.routes').then(m => m.ADMIN_ROUTES),
      },
    ],
  },

  // Customer Lazy Routes
  {
    path: 'customer',
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./Backend/customer/customer.routes').then(m => m.CUSTOMER_ROUTES),
      },
    ],
  },

  // Delivery Staff Lazy Routes
  {
    path: 'deliverystaff',
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./Backend/deliverystaff/deliverystaff.routes').then(m => m.DELIVERY_ROUTES),
      },
    ],
  },

  { path: '**', redirectTo: 'home' },
];
