import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FoodproductComponent } from './components/foodproduct/foodproduct.component';
import { ContactusComponent } from './components/contactus/contactus.component';
import { PromoComponent } from './components/promo/promo.component';
import { ThalifoodComponent } from './components/thalifood/thalifood.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { HeroVidComponent } from './components/hero-vid/hero-vid.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'FoodieWorld';
}
