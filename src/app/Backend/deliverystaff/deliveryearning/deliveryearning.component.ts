import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

interface EarningSummary {
  title: string;
  amount: number;
  icon: string;
  gradient: string;
  percentage?: number;
  trend?: 'up' | 'down';
}

@Component({
  selector: 'app-deliveryearning',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './deliveryearning.component.html',
  styleUrls: ['./deliveryearning.component.css']
})
export class DeliveryearningComponent implements OnInit {

  activeView: 'daily' | 'weekly' | 'monthly' = 'daily';

  earningsSummary: EarningSummary[] = [
    { title: "Today's Earnings", amount: 1250, icon: '💰', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', percentage: 12, trend: 'up' },
    { title: 'This Week', amount: 8750, icon: '📅', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', percentage: 8, trend: 'up' },
    { title: 'This Month', amount: 32500, icon: '📊', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', percentage: 15, trend: 'up' },
    { title: 'Total Earnings', amount: 145750, icon: '🏆', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', percentage: 22, trend: 'up' }
  ];

  dailyEarnings = { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], data: [850, 1200, 950, 1400, 1100, 1350, 1250] };
  weeklyEarnings = { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], data: [6800, 7200, 8100, 8750] };
  monthlyEarnings = { labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'], data: [28500, 31200, 29800, 35400, 33100, 32500] };

  dailyBreakdownData: ChartData<'doughnut'> = {
    labels: ['Morning (6-12)', 'Afternoon (12-6)', 'Evening (6-10)', 'Night (10-6)'],
    datasets: [{
      data: [320, 580, 420, 180],
      backgroundColor: [
        'rgba(255, 193, 7, 0.8)',
        'rgba(40, 167, 69, 0.8)',
        'rgba(220, 53, 69, 0.8)',
        'rgba(108, 117, 125, 0.8)'
      ],
      borderColor: [
        'rgba(255, 193, 7, 1)',
        'rgba(40, 167, 69, 1)',
        'rgba(220, 53, 69, 1)',
        'rgba(108, 117, 125, 1)'
      ],
      borderWidth: 2,
      hoverOffset: 15
    }]
  };

  weeklyComparisonData: ChartData<'bar'> = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      { label: 'This Week', data: [850, 1200, 950, 1400, 1100, 1350, 1250], backgroundColor: 'rgba(102, 126, 234, 0.8)', borderColor: 'rgba(102, 126, 234, 1)', borderWidth: 2, borderRadius: 8, borderSkipped: false },
      { label: 'Last Week', data: [780, 1100, 900, 1250, 1050, 1200, 1100], backgroundColor: 'rgba(240, 147, 251, 0.6)', borderColor: 'rgba(240, 147, 251, 1)', borderWidth: 2, borderRadius: 8, borderSkipped: false }
    ]
  };

  monthlyTrendsData: ChartData<'line'> = {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
    datasets: [{
      label: 'Monthly Earnings',
      data: [26500, 28500, 31200, 29800, 35400, 33100, 32500],
      borderColor: 'rgba(67, 233, 123, 1)',
      backgroundColor: 'rgba(67, 233, 123, 0.1)',
      borderWidth: 4,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgba(67, 233, 123, 1)',
      pointBorderColor: '#fff',
      pointBorderWidth: 3,
      pointRadius: 8,
      pointHoverRadius: 12,
      pointHoverBackgroundColor: 'rgba(67, 233, 123, 1)',
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 4
    }]
  };

  orderTypeData: ChartData<'pie'> = {
    labels: ['Food Delivery', 'Groceries', 'Pharmacy', 'Electronics', 'Others'],
    datasets: [{
      data: [550, 150, 80, 45, 22],
      backgroundColor: [
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 205, 86, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(153, 102, 255, 0.8)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 205, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)'
      ],
      borderWidth: 3,
      hoverOffset: 20
    }]
  };

  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        cornerRadius: 8,
        displayColors: false,
        callbacks: { label: (ctx) => `₹${ctx.parsed.y.toLocaleString()}` }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#666', font: { size: 12 } } },
      y: {
        grid: { color: 'rgba(0,0,0,0.1)' },
        ticks: { color: '#666', font: { size: 12 }, callback: (value) => '₹' + (value as number).toLocaleString() }
      }
    },
    interaction: { intersect: false, mode: 'index' }
  };

  chartType: ChartType = 'line';
  chartData: ChartData<'line'> = { labels: [], datasets: [] };

  ngOnInit() { this.updateChartData(); }
  setActiveView(view: 'daily' | 'weekly' | 'monthly') { this.activeView = view; this.updateChartData(); }

  private updateChartData() {
    let currentData;
    let gradient;
    switch (this.activeView) {
      case 'daily': currentData = this.dailyEarnings; gradient = 'rgba(102, 126, 234, 0.1)'; break;
      case 'weekly': currentData = this.weeklyEarnings; gradient = 'rgba(67, 233, 123, 0.1)'; break;
      case 'monthly': currentData = this.monthlyEarnings; gradient = 'rgba(240, 147, 251, 0.1)'; break;
    }
    this.chartData = {
      labels: currentData.labels,
      datasets: [{
        data: currentData.data,
        borderColor: this.getChartBorderColor(),
        backgroundColor: gradient,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: this.getChartBorderColor(),
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    };
  }

  private getChartBorderColor(): string {
    switch (this.activeView) {
      case 'daily': return '#667eea';
      case 'weekly': return '#43e97b';
      case 'monthly': return '#f093fb';
      default: return '#667eea';
    }
  }

  formatCurrency(amount: number): string { return `₹${amount.toLocaleString()}`; }
  getViewTitle(): string {
    switch (this.activeView) {
      case 'daily': return 'Daily Earnings (Last 7 Days)';
      case 'weekly': return 'Weekly Earnings (Last 4 Weeks)';
      case 'monthly': return 'Monthly Earnings (Last 6 Months)';
      default: return 'Earnings Overview';
    }
  }
  getTotalDailyEarnings(): number {
    return (this.dailyBreakdownData.datasets[0].data as number[]).reduce((a, b) => a + b, 0);
  }

  // ✅ Fixed Chart Options for v4
  doughnutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { padding: 20, usePointStyle: true, font: { size: 12, weight: 500 } }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)', titleColor: '#fff', bodyColor: '#fff', cornerRadius: 8,
        callbacks: {
          label: (ctx) => {
            const total = (ctx.dataset.data as number[]).reduce((a, b) => a + b, 0);
            const percentage = ((ctx.parsed / total) * 100).toFixed(1);
            return `${ctx.label}: ₹${ctx.parsed} (${percentage}%)`;
          }
        }
      }
    },
    animation: { duration: 2000, easing: 'easeInOutQuart' }
  };

  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { padding: 20, usePointStyle: true, font: { size: 12, weight: 500 } } },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)', titleColor: '#fff', bodyColor: '#fff', cornerRadius: 8,
        callbacks: { label: (ctx) => `${ctx.dataset.label}: ₹${ctx.parsed.y.toLocaleString()}` }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#666', font: { size: 11, weight: 500 } } },
      y: {
        grid: { color: 'rgba(0,0,0,0.1)' },
        ticks: { color: '#666', font: { size: 11 }, callback: (value) => '₹' + (value as number).toLocaleString() }
      }
    },
    animation: { duration: 2000, easing: 'easeInOutQuart' }
  };

  lineOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', titleColor: '#fff', bodyColor: '#fff', cornerRadius: 8, callbacks: { label: (ctx) => `₹${ctx.parsed.y.toLocaleString()}` } } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#666', font: { size: 11, weight: 500 } } },
      y: {
        grid: { color: 'rgba(0,0,0,0.1)' },
        ticks: { color: '#666', font: { size: 11 }, callback: (value) => '₹' + (value as number).toLocaleString() }
      }
    },
    interaction: { intersect: false, mode: 'index' },
    animation: { duration: 2500, easing: 'easeInOutQuart' }
  };

  pieOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15, usePointStyle: true, font: { size: 11, weight: 500 },
          generateLabels: (chart) => {
            const data = chart.data;
            if (data.labels && data.datasets.length) {
              return data.labels.map((label, i) => {
                const dataset = data.datasets[0];
                const total = (dataset.data as number[]).reduce((a, b) => a + b, 0);
                const value = dataset.data[i] as number;
                const percentage = ((value / total) * 100).toFixed(0);
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: (dataset.backgroundColor as string[])[i],
                  strokeStyle: (dataset.borderColor as string[])[i],
                  lineWidth: dataset.borderWidth as number,
                  hidden: false,
                  index: i
                } as any;
              });
            }
            return [];
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)', titleColor: '#fff', bodyColor: '#fff', cornerRadius: 8,
        callbacks: {
          label: (ctx) => {
            const total = (ctx.dataset.data as number[]).reduce((a, b) => a + b, 0);
            const percentage = ((ctx.parsed / total) * 100).toFixed(1);
            return `${ctx.label}: ${ctx.parsed} orders (${percentage}%)`;
          }
        }
      }
    },
    animation: { duration: 2200, easing: 'easeInOutQuart' }
  };
}
