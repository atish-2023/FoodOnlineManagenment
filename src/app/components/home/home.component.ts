import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import all your child components
import { HerosectionComponent } from '../herosection/herosection.component';
import { FooterComponent } from '../footer/footer.component';
import { NavbarComponent } from '../navbar/navbar.component';
import { ContactusComponent } from '../contactus/contactus.component';
import { ThalifoodComponent } from '../thalifood/thalifood.component';
import { FoodproductComponent } from '../foodproduct/foodproduct.component';
import { PromoComponent } from '../promo/promo.component';
import { TestimonialsComponent } from '../testimonials/testimonials.component';
import { HeroVidComponent } from '../hero-vid/hero-vid.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HerosectionComponent,
    FoodproductComponent,
    // ThalifoodComponent,
    PromoComponent,
    // HeroVidComponent,
    TestimonialsComponent,
    ContactusComponent,
    FooterComponent

  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent { }
