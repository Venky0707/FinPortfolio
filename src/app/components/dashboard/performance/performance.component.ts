import { Component, AfterViewInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import Chart from 'chart.js/auto';
import { PortfolioData } from '../../../model/portfolioData';
import { PortfolioService } from '../../../services/portfolio.service';
@Component({
	selector: 'app-performance',
	imports: [CommonModule],
	templateUrl: './performance.component.html',
	styleUrl: './performance.component.css'
})
export class PerformanceComponent {
	constructor(private portfolioService: PortfolioService) {}
  
	ngAfterViewInit() {
		this.portfolioService.getPerformance().subscribe(data => {
			const ctx = document.getElementById('performanceChart') as HTMLCanvasElement;
			if (!ctx) return;

			new Chart(ctx, {
				type: 'line',
				data: {
					labels: data.map(d => d.month),
					datasets: [
						{
							label: 'Portfolio',
							data: data.map(d => d.portfolio),
							borderColor: '#4e73df',
							fill: false,
							tension: 0.2
						},
						{
							label: 'Benchmark',
							data: data.map(d => d.benchmark),
							borderColor: '#e74a3b',
							fill: false,
							tension: 0.2
						}
					]
				},
				options: {
					responsive: true,
					plugins: { legend: { position: 'top' } },
					interaction: { mode: 'nearest', intersect: false },
					scales: { y: { beginAtZero: false } }
				}
			});
		});
		}
}
