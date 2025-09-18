import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';




@Component({
  selector: 'app-admindashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule, NgChartsModule, RouterModule],
  templateUrl: './admindashboard.component.html',
  styleUrls: ['./admindashboard.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmindashboardComponent {

  // Sidebar toggle state
  sidebarActive: boolean = false;


  constructor(private router: Router) { }

  // Method must exist here
  toggleSidebar(): void {
    this.sidebarActive = !this.sidebarActive;

  }

  logout() {
    // Clear token/session
    localStorage.removeItem('token');
    // Navigate to login page
    this.router.navigate(['/login']);
  }

  // Debug method for profile click
  onProfileClick() {

    this.router.navigate(['/admin/adminprofile'])


  }


  // Bar Chart (Sales)
  salesData: ChartData<'bar'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [1200, 1500, 1000, 2000, 1800, 2200, 2500],
        label: 'Sales',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }
    ]
  };
  salesOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  // Pie Chart (Top Dishes)
  dishData: ChartData<'pie'> = {
    labels: ['Pizza', 'Burger', 'Pasta', 'Sandwich', 'Coke'],
    datasets: [
      {
        data: [50, 30, 20, 15, 10],
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 205, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1
      }
    ]
  };
  pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  // Doughnut Chart (Order Status)
  statusData: ChartData<'doughnut'> = {
    labels: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'],
    datasets: [
      {
        data: [10, 20, 15, 55],
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 205, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)'
        ],
        borderWidth: 1
      }
    ]
  };
  doughnutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };
}
