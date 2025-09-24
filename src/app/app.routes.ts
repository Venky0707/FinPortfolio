import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard-index/dashboard-index.component')
      .then(m => m.DashboardIndexComponent)
  },
  {
    path: 'investment',
    loadComponent: () => import('./components/investment/investment.component')
      .then(m => m.InvestmentComponent)
  },
];
