import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ChartType, ChartOptions, ChartData } from 'chart.js';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.css']
})
export class ChartComponent implements OnChanges {
  @Input() type: ChartType = 'bar';
  @Input() data: ChartData = { labels: [], datasets: [] };
  @Input() options: ChartOptions = {};

  // Palette MBM Legal
  private readonly COLORS = {
    blue:        'rgba(26,  58, 107, 0.85)',
    blueLight:   'rgba(41,  82, 163, 0.7)',
    gold:        'rgba(201,168,  76, 0.85)',
    goldLight:   'rgba(240,217, 139, 0.6)',
    slate:       'rgba(100,116, 139, 0.7)',
    teal:        'rgba( 20,184, 166, 0.75)',
    rose:        'rgba(244, 63,  94, 0.75)',
    gradBlue:    '#1a3a6b',
    gradGold:    '#c9a84c',
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['type'] || changes['data'] || changes['options']) {
      this.applyDefaultOptions();
      this.applyDatasetStyles();
    }
  }

  /* ── Options Chart.js pro ── */
  private applyDefaultOptions(): void {
    const isPie  = this.type === 'pie'  || this.type === 'doughnut';
    const isLine = this.type === 'line';

    const baseOptions: ChartOptions = {
      responsive: true,
      maintainAspectRatio: false,

      animation: {
        duration: 800,
        easing: 'easeInOutQuart'
      },

      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#64748b',
            font: { family: "'DM Sans', sans-serif", size: 12, weight: 500 },
            padding: 20,
            usePointStyle: true,
            pointStyleWidth: 10,
            boxHeight: 8
          }
        },
        tooltip: {
          backgroundColor: '#0f2447',
          titleColor: '#f0d98b',
          bodyColor: '#e2e8f0',
          titleFont: { family: "'DM Sans', sans-serif", size: 13, weight: 'bold' },
          bodyFont:  { family: "'DM Sans', sans-serif", size: 12 },
          padding: 14,
          cornerRadius: 10,
          displayColors: true,
          boxPadding: 6,
          borderColor: 'rgba(201,168,76,0.3)',
          borderWidth: 1
        }
      },

      scales: isPie ? {} : {
        x: {
          grid: { display: false, drawTicks: false },
          border: { display: false },
          ticks: {
            color: '#94a3b8',
            font: { family: "'DM Sans', sans-serif", size: 11 },
            padding: 8
          }
        },
        y: {
          grid: {
            color: 'rgba(226,232,240,0.8)',
            drawTicks: false
          },
          border: { display: false, dash: [4, 4] },
          ticks: {
            color: '#94a3b8',
            font: { family: "'DM Sans', sans-serif", size: 11 },
            padding: 10
          }
        }
      },

      elements: isLine ? {
        line:  { tension: 0.4, borderWidth: 2.5 },
        point: { radius: 4, hoverRadius: 6, borderWidth: 2, backgroundColor: '#fff' }
      } : {}
    };

    this.options = { ...baseOptions, ...this.options };
  }

  /* ── Styles datasets automatiques ── */
  private applyDatasetStyles(): void {
    if (!this.data?.datasets) return;

    const palette = [
      this.COLORS.blue,
      this.COLORS.gold,
      this.COLORS.blueLight,
      this.COLORS.teal,
      this.COLORS.rose,
      this.COLORS.slate,
    ];

    const isPie  = this.type === 'pie'  || this.type === 'doughnut';
    const isLine = this.type === 'line';

    this.data.datasets = this.data.datasets.map((ds, i) => {
      const color = palette[i % palette.length];

      if (isPie) {
        return {
          ...ds,
          backgroundColor: [
            this.COLORS.blue,
            this.COLORS.gold,
            this.COLORS.blueLight,
            this.COLORS.teal,
            this.COLORS.rose,
            this.COLORS.slate,
          ],
          borderColor: '#ffffff',
          borderWidth: 2,
          hoverOffset: 8
        };
      }

      if (isLine) {
        return {
          ...ds,
          borderColor: color,
          backgroundColor: color.replace(/[\d.]+\)$/, '0.08)'),
          fill: true,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: color,
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7
        };
      }

      // Bar
      return {
        ...ds,
        backgroundColor: color,
        hoverBackgroundColor: color.replace(/[\d.]+\)$/, '1)'),
        borderRadius: 6,
        borderSkipped: false
      };
    });
  }
}