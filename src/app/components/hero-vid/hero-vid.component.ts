import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-vid',
  imports: [],
  templateUrl: './hero-vid.component.html',
  styleUrl: './hero-vid.component.css'
})
export class HeroVidComponent {
  constructor()
  {
    console.log("hero video loaded")
  }

}
