
import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/herosection/herosection.component').then(m => m.HerosectionComponent),
  },
  {
    path: 'thali',
    loadComponent: () =>
      import('./components/thalifood/thalifood.component').then(m => m.ThalifoodComponent),
  },
  {
    path: 'promo',
    loadComponent: () =>
      import('./components/promo/promo.component').then(m => m.PromoComponent),
  },
  {
    path: 'hero-vid',
    loadComponent: () =>
      import('./components/hero-vid/hero-vid.component').then(m => m.HeroVidComponent),
  },
  {
    path: 'testimonials',
    loadComponent: () =>
      import('./components/testimonials/testimonials.component').then(m => m.TestimonialsComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./components/contactus/contactus.component').then(m => m.ContactusComponent),
  },
  {
    path: 'footer',
    loadComponent: () =>
      import('./components/footer/footer.component').then(m => m.FooterComponent),
  },
  {
    path: 'navbar',
    loadComponent: () =>
      import('./components/navbar/navbar.component').then(m => m.NavbarComponent),
  },
];
