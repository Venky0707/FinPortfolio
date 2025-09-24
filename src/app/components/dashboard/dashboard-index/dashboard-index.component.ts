import { Component } from '@angular/core';
import { PortfolioSummaryComponent } from '../portfolio-summary/portfolio-summary.component';
import { PerformanceComponent } from '../performance/performance.component';
import { AssetAllocationComponent } from '../asset-allocation/asset-allocation.component';

@Component({
  selector: 'app-dashboard-index',
  imports: [AssetAllocationComponent , PerformanceComponent , PortfolioSummaryComponent],
  templateUrl: './dashboard-index.component.html',
  styleUrl: './dashboard-index.component.css'
})
export class DashboardIndexComponent {

}
