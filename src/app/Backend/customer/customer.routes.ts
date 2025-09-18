import { Routes } from '@angular/router';

export const CUSTOMER_ROUTES: Routes = [
    {
        path: 'customerdashboard',
        loadComponent: () =>
            import('./customerdashboard/customerdashboard.component').then(m => m.CustomerdashboardComponent),
    },
    {
        path: 'cart',
        loadComponent: () =>
            import('./cart/cart.component').then(m => m.CartComponent),
    },
    {
        path: 'order-history',
        loadComponent: () =>
            import('./orderhistory/orderhistory.component').then(m => m.OrderhistoryComponent),
    },
    {
        path: 'order-tracking',
        loadComponent: () =>
            import('./ordertracking/ordertracking.component').then(m => m.OrdertrackingComponent),
    },
    {
        path: 'profile',
        loadComponent: () =>
            import('./profile/profile.component').then(m => m.ProfileComponent),
    },
    { path: '', redirectTo: 'customerdashboard', pathMatch: 'full' }
];
