import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { PortfolioService } from '../../../services/portfolio.service';
@Component({
  selector: 'app-asset-allocation',
  imports: [CommonModule],
  templateUrl: './asset-allocation.component.html',
  styleUrl: './asset-allocation.component.css'
})
export class AssetAllocationComponent {
 constructor(private portfolioService: PortfolioService) {}

  ngAfterViewInit(): void {
    this.portfolioService.getAssetAllocation().subscribe(data => {
      const ctx = document.getElementById('assetChart') as HTMLCanvasElement;
      if (!ctx) return;

      new Chart(ctx, {
        type: 'pie',
        data: {
          labels: data.map(d => d.asset),
          datasets: [{
            label: 'Asset Allocation',
            data: data.map(d => d.value),
            backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e']
          }]
        },
        options: { responsive: true }
      });
    });
  }
}
