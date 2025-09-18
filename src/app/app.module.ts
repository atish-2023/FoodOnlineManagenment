import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { HerosectionComponent } from './components/herosection/herosection.component';
import { FoodproductComponent } from './components/foodproduct/foodproduct.component';
import { ContactusComponent } from './components/contactus/contactus.component';
import { PromoComponent } from './components/promo/promo.component';
import { ThalifoodComponent } from './components/thalifood/thalifood.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { routes } from './app.routes';

@NgModule({
  declarations: [
   
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    ReactiveFormsModule,
    HttpClientModule,
    AppComponent,
    FooterComponent,
    HerosectionComponent,
    FoodproductComponent,
    ContactusComponent,
    PromoComponent,
    ThalifoodComponent,
    TestimonialsComponent
  ],
  providers: []
})
export class AppModule { }