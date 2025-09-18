import { Routes } from '@angular/router';

export const DELIVERY_ROUTES: Routes = [
    {
        path: 'delivery-earning',
        loadComponent: () =>
            import('./deliveryearning/deliveryearning.component').then(
                m => m.DeliveryearningComponent
            ),
    },
    {
        path: 'deliverystaffdashboard',
        loadComponent: () =>
            import('./deliverydashboard/deliverydashboard.component').then(
                m => m.DeliverydashboardComponent
            ),
    },
    {
        path: 'order-details',
        loadComponent: () =>
            import('./orderdetails/orderdetails.component').then(
                m => m.OrderdetailsComponent
            ),
    },
    {
        path: 'delivery-status',
        loadComponent: () =>
            import('./deliverystatus/deliverystatus.component').then(
                m => m.DeliverystatusComponent
            ),
    },


    {
        path: 'report-issue',
        loadComponent: () =>
            import('./reportissue/reportissue.component').then(
                m => m.ReportissueComponent
            ),
    },
    { path: '', redirectTo: 'deliverystaffdashboard', pathMatch: 'full' },
];
