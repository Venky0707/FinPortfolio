// src/app/services/portfolio.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { PortfolioData } from '../model/portfolioData';
import { AssetAllocation } from '../model/assetData';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
 private performanceData: PortfolioData[] = [
    { month: 'Jan', portfolio: 50000, benchmark: 50000 },
    { month: 'Feb', portfolio: 52000, benchmark: 51000 },
    { month: 'Mar', portfolio: 53000, benchmark: 51500 },
    { month: 'Apr', portfolio: 54000, benchmark: 52500 },
    { month: 'May', portfolio: 55000, benchmark: 54000 },
    { month: 'Jun', portfolio: 55200, benchmark: 54500 }
  ];

  getPerformance(): Observable<PortfolioData[]> {
    return of(this.performanceData).pipe(delay(500));
  }

  getAssetAllocation(): Observable<AssetAllocation[]> {
    const data: AssetAllocation[] = [
      { asset: 'Stocks', value: 50 },
      { asset: 'Bonds', value: 30 },
      { asset: 'Cash', value: 15 },
      { asset: 'Crypto', value: 5 }
    ];
    return of(data).pipe(delay(500)); 
  }
}
