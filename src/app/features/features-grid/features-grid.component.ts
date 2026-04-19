import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { FeatureCardComponent } from '../../shared/components/feature-card/feature-card.component';

@Component({
  selector: 'app-features-grid',
  standalone: true,
  imports: [SectionHeaderComponent, FeatureCardComponent],
  templateUrl: './features-grid.component.html',
  styleUrl: './features-grid.component.css'
})
export class FeaturesGridComponent {
  features = [
    {
      tag: 'Adaptive UX',
      title: 'Interfaces that react to intent',
      description: 'Layouts, data states and interactions designed to feel predictive, fluid and purposeful.'
    },
    {
      tag: 'Motion System',
      title: 'Elegant motion without noise',
      description: 'Animations support hierarchy, feedback and delight while respecting clarity and performance.'
    },
    {
      tag: '3D Ready',
      title: 'Spline-friendly immersive layer',
      description: 'Prepared for futuristic 3D scenes, hero visuals and interactive product storytelling.'
    },
    {
      tag: 'Microinteractions',
      title: 'Lottie-driven UI feedback',
      description: 'Microanimations for loading, confirmations and state changes that feel polished and modern.'
    },
    {
      tag: 'Accessibility',
      title: 'Built with inclusive design in mind',
      description: 'Color contrast, keyboard flow, semantic structure and readable motion choices.'
    },
    {
      tag: 'Performance',
      title: 'Core Web Vitals aware',
      description: 'Efficient CSS, structured content and scalable front-end decisions for a faster experience.'
    }
  ];
}
