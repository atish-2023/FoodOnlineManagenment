import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DeliveryStep {
  id: string;
  title: string;
  time: string;
  completed: boolean;
  active: boolean;
}

interface ActiveDelivery {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  distance: string;
  eta: string;
  status: 'out-for-delivery' | 'delivered';
  steps: DeliveryStep[];
}

interface DeliveryHistory {
  orderId: string;
  customerName: string;
  items: string;
  location: string;
  deliveredTime: string;
  duration: string;
  distance: string;
}

interface DailyStats {
  deliveredToday: number;
  inProgress: number;
}

@Component({
  selector: 'app-deliverystatus',
  imports: [CommonModule],
  templateUrl: './deliverystatus.component.html',
  styleUrl: './deliverystatus.component.css'
})
export class DeliverystatusComponent implements OnInit {
  dailyStats: DailyStats = {
    deliveredToday: 12,
    inProgress: 3
  };

  activeDelivery: ActiveDelivery | null = null;
  deliveryHistory: DeliveryHistory[] = [];

  ngOnInit(): void {
    this.loadActiveDelivery();
    this.loadDeliveryHistory();
  }

  private loadActiveDelivery(): void {
    // Sample data - replace with actual API call
    this.activeDelivery = {
      orderId: 'FW-2024-105',
      customerName: 'Atish Kumar',
      customerPhone: '+919876543210',
      customerAddress: '123 MG Road, Koregaon Park, Pune, Maharashtra - 411001',
      distance: '2.5 km',
      eta: '12 mins',
      status: 'out-for-delivery',
      steps: [
        {
          id: 'accepted',
          title: 'Order Accepted',
          time: '2:30 PM',
          completed: true,
          active: false
        },
        {
          id: 'prepared',
          title: 'Food Prepared',
          time: '2:45 PM',
          completed: true,
          active: false
        },
        {
          id: 'picked-up',
          title: 'Order Picked Up',
          time: '3:00 PM',
          completed: true,
          active: false
        },
        {
          id: 'out-for-delivery',
          title: 'Out for Delivery',
          time: '3:15 PM',
          completed: true,
          active: true
        },
        {
          id: 'delivered',
          title: 'Delivered',
          time: 'ETA: 3:30 PM',
          completed: false,
          active: false
        }
      ]
    };
  }

  private loadDeliveryHistory(): void {
    // Sample data - replace with actual API call
    this.deliveryHistory = [
      {
        orderId: 'FW-2024-104',
        customerName: 'Raj Patel',
        items: '1x Chicken Burger, 2x Pepsi',
        location: 'Bandra West, Mumbai',
        deliveredTime: '1 hr ago',
        duration: '28 mins',
        distance: '3.2 km'
      },
      {
        orderId: 'FW-2024-103',
        customerName: 'Priya Sharma',
        items: '1x Caesar Salad, 1x Orange Juice',
        location: 'Central Bangalore',
        deliveredTime: '2 hrs ago',
        duration: '35 mins',
        distance: '4.1 km'
      },
      {
        orderId: 'FW-2024-102',
        customerName: 'Amit Singh',
        items: '2x Margherita Pizza, 1x Coke',
        location: 'Powai, Mumbai',
        deliveredTime: '3 hrs ago',
        duration: '22 mins',
        distance: '1.8 km'
      }
    ];
  }

  markAsDelivered(): void {
    if (this.activeDelivery) {
      // Update the delivery status
      this.activeDelivery.status = 'delivered';
      
      // Update the steps
      const deliveredStep = this.activeDelivery.steps.find(step => step.id === 'delivered');
      const outForDeliveryStep = this.activeDelivery.steps.find(step => step.id === 'out-for-delivery');
      
      if (deliveredStep && outForDeliveryStep) {
        deliveredStep.completed = true;
        deliveredStep.active = true;
        deliveredStep.time = new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        });
        
        outForDeliveryStep.active = false;
      }

      // Move to delivery history
      const historyItem: DeliveryHistory = {
        orderId: this.activeDelivery.orderId,
        customerName: this.activeDelivery.customerName,
        items: 'Order items', // Would come from order details
        location: this.getLocationFromAddress(this.activeDelivery.customerAddress),
        deliveredTime: 'Just now',
        duration: this.calculateDuration(),
        distance: this.activeDelivery.distance
      };

      this.deliveryHistory.unshift(historyItem);
      
      // Update stats
      this.dailyStats.deliveredToday++;
      this.dailyStats.inProgress--;

      // Clear active delivery after a short delay to show completion
      setTimeout(() => {
        this.activeDelivery = null;
      }, 2000);

      console.log('Order marked as delivered');
      // Here you would typically call an API to update the delivery status
      // this.deliveryService.markAsDelivered(this.activeDelivery.orderId);
    }
  }

  callCustomer(): void {
    if (this.activeDelivery) {
      window.location.href = `tel:${this.activeDelivery.customerPhone}`;
    }
  }

  navigateToCustomer(): void {
    if (this.activeDelivery) {
      const encodedAddress = encodeURIComponent(this.activeDelivery.customerAddress);
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
      window.open(mapsUrl, '_blank');
    }
  }

  private getLocationFromAddress(address: string): string {
    // Extract city/area from full address
    const parts = address.split(', ');
    return parts.length >= 2 ? parts.slice(-3, -1).join(', ') : address;
  }

  private calculateDuration(): string {
    // Calculate duration based on the steps
    if (this.activeDelivery) {
      const acceptedStep = this.activeDelivery.steps.find(step => step.id === 'accepted');
      if (acceptedStep) {
        // Simple calculation - in real app would use actual timestamps
        return '30 mins';
      }
    }
    return '30 mins';
  }

  getStepClass(step: DeliveryStep): string {
    if (step.completed && step.active) {
      return 'progress-step completed active';
    } else if (step.completed) {
      return 'progress-step completed';
    } else if (step.active) {
      return 'progress-step active';
    }
    return 'progress-step';
  }

  refreshData(): void {
    // Refresh delivery data
    this.loadActiveDelivery();
    this.loadDeliveryHistory();
  }
}
