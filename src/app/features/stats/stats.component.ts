import { Component } from '@angular/core';
import { MetricCardComponent } from '../../shared/components/metric-card/metric-card.component';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [MetricCardComponent],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.css'
})
export class StatsComponent {
  metrics = [
    { value: '92%', label: 'Perceived product clarity' },
    { value: '3.2x', label: 'Faster design validation' },
    { value: 'A+', label: 'Premium visual consistency' },
    { value: 'WCAG', label: 'Accessibility-oriented decisions' }
  ];
}
