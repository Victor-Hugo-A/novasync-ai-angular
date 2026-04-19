import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { PremiumButtonComponent } from '../../shared/components/premium-button/premium-button.component';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [SectionHeaderComponent, PremiumButtonComponent],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css'
})
export class PricingComponent {
  plans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'For early validation and clean interface exploration.',
      features: ['Premium layout', 'Responsive architecture', 'Refined visual language'],
      highlighted: false
    },
    {
      name: 'Scale',
      price: '$79',
      description: 'For ambitious digital products needing stronger perceived value.',
      features: ['Motion-ready sections', 'Component system', 'Lottie-ready flows'],
      highlighted: true
    },
    {
      name: 'Vision',
      price: '$149',
      description: 'For futuristic launches with immersive storytelling direction.',
      features: ['Spline-ready hero', 'Premium narrative flow', 'Performance mindset'],
      highlighted: false
    }
  ];
}
