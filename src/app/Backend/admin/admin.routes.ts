import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
    {
        path: 'admindashboard',
        loadComponent: () =>
            import('./admindashboard/admindashboard.component').then(m => m.AdmindashboardComponent),
    },
    {
        path: 'orders',
        loadComponent: () =>
            import('./manageorders/manageorders.component').then(m => m.ManageordersComponent),
    },
    {
        path: 'dishes',
        loadComponent: () =>
            import('./managedishes/managedishes.component').then(m => m.ManagedishesComponent),
    },
    {
        path: 'customers',
        loadComponent: () =>
            import('./managecustomers/managecustomers.component').then(m => m.ManagecustomersComponent),
    },
    {
        path: 'staff',
        loadComponent: () =>
            import('./managestaff/managestaff.component').then(m => m.ManagestaffComponent),
    },
    {
        path: 'reports',
        loadComponent: () =>
            import('./analyticsreport/analyticsreport.component').then(m => m.AnalyticsreportComponent),
    },
    {
        path: 'adminprofile',
        loadComponent: () =>
            import('./profile/profile.component').then(m => m.ProfileComponent),
    },
    { path: '', redirectTo: 'admindashboard', pathMatch: 'full' }
];
