import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {
  testimonials = [
    {
      quote: 'Premium visual hierarchy and polished UI composition.',
      author: 'Design System Focus'
    },
    {
      quote: 'Reusable Angular components with scalable structure.',
      author: 'Architecture Focus'
    },
    {
      quote: 'Responsive, accessible and performance-aware front-end decisions.',
      author: 'Engineering Focus'
    }
  ];
}
