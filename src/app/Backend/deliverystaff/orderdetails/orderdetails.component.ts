import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Customer {
  name: string;
  phone: string;
  address: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  customer: Customer;
  total: number;
  status: 'accepted' | 'preparing' | 'picked-up' | 'out-for-delivery' | 'delivered';
  priority: 'high' | 'medium' | 'low';
  placedTime: Date;
  estimatedDelivery?: Date;
}

@Component({
  selector: 'app-orderdetails',
  imports: [CommonModule],
  templateUrl: './orderdetails.component.html',
  styleUrl: './orderdetails.component.css'
})
export class OrderdetailsComponent implements OnInit {
  staffId: string = 'D102';
  orders: Order[] = [];

  ngOnInit(): void {
    this.loadOrders();
  }

  private loadOrders(): void {
    // Sample data - replace with actual API call
    this.orders = [
      {
        id: 'FW-2024-105',
        items: [
          { name: 'Margherita Pizza (Large)', quantity: 2, price: 350 },
          { name: 'Coca Cola (500ml)', quantity: 1, price: 40 }
        ],
        customer: {
          name: 'Atish Kumar',
          phone: '+919876543210',
          address: '123 MG Road, Koregaon Park, Pune, Maharashtra - 411001'
        },
        total: 890,
        status: 'accepted',
        priority: 'high',
        placedTime: new Date(Date.now() - 25 * 60000), // 25 minutes ago
        estimatedDelivery: new Date(Date.now() + 35 * 60000) // 35 minutes from now
      },
      {
        id: 'FW-2024-106',
        items: [
          { name: 'Chicken Burger Deluxe', quantity: 1, price: 280 },
          { name: 'Pepsi (500ml)', quantity: 2, price: 80 },
          { name: 'French Fries', quantity: 1, price: 120 }
        ],
        customer: {
          name: 'Raj Patel',
          phone: '+919876500000',
          address: '456 Linking Road, Bandra West, Mumbai, Maharashtra - 400050'
        },
        total: 650,
        status: 'preparing',
        priority: 'medium',
        placedTime: new Date(Date.now() - 45 * 60000), // 45 minutes ago
        estimatedDelivery: new Date(Date.now() + 20 * 60000) // 20 minutes from now
      },
      {
        id: 'FW-2024-107',
        items: [
          { name: 'Caesar Salad', quantity: 1, price: 220 },
          { name: 'Grilled Chicken', quantity: 1, price: 350 },
          { name: 'Fresh Orange Juice', quantity: 1, price: 80 }
        ],
        customer: {
          name: 'Priya Sharma',
          phone: '+919123456789',
          address: '789 Brigade Road, Central Bangalore, Karnataka - 560025'
        },
        total: 750,
        status: 'picked-up',
        priority: 'low',
        placedTime: new Date(Date.now() - 60 * 60000), // 1 hour ago
        estimatedDelivery: new Date(Date.now() + 15 * 60000) // 15 minutes from now
      }
    ];
  }

  updateOrderStatus(orderId: string, newStatus: Order['status']): void {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      console.log(`Order ${orderId} status updated to ${newStatus}`);
      // Here you would typically call an API to update the order status
      // this.orderService.updateOrderStatus(orderId, newStatus);
    }
  }

  onStatusChange(event: Event, orderId: string): void {
    const target = event.target as HTMLSelectElement;
    const newStatus = target.value as Order['status'];
    this.updateOrderStatus(orderId, newStatus);
  }

  viewOnMap(customerAddress: string): void {
    // Open maps application with customer address
    const encodedAddress = encodeURIComponent(customerAddress);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(mapsUrl, '_blank');
  }

  callCustomer(phoneNumber: string): void {
    window.location.href = `tel:${phoneNumber}`;
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `Placed ${diffInMinutes} min ago`;
    } else {
      const hours = Math.floor(diffInMinutes / 60);
      return `Placed ${hours} hr ago`;
    }
  }

  getStatusEmoji(status: Order['status']): string {
    const statusEmojis = {
      'accepted': '✓',
      'preparing': '👨‍🍳',
      'picked-up': '📦',
      'out-for-delivery': '🚗',
      'delivered': '✅'
    };
    return statusEmojis[status];
  }

  getStatusLabel(status: Order['status']): string {
    const statusLabels = {
      'accepted': 'Accepted',
      'preparing': 'Preparing',
      'picked-up': 'Picked Up',
      'out-for-delivery': 'Out for Delivery',
      'delivered': 'Delivered'
    };
    return statusLabels[status];
  }

  get activeOrdersCount(): number {
    return this.orders.filter(order => order.status !== 'delivered').length;
  }
}
