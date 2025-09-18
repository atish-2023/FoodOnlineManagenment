import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {

  constructor() {
    console.log('🚀 ProfileComponent constructor called - Component is loading!');
  }

  ngOnInit() {
    console.log('✅ ProfileComponent ngOnInit called - Component fully initialized!');
  }
}
