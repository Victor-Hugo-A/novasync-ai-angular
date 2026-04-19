import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FaqComponent {
  faqs = [
    {
      question: 'Why is this a strong portfolio project?',
      answer: 'Because it combines refined visual design, Angular architecture, responsiveness, motion thinking and product storytelling.'
    },
    {
      question: 'Where do Spline and Lottie fit here?',
      answer: 'Spline can enrich the hero with immersive 3D presence, while Lottie can power microinteractions, feedback states and animated icons.'
    },
    {
      question: 'Does this project demonstrate front-end maturity?',
      answer: 'Yes. It shows componentization, consistent design-system thinking, accessibility awareness and performance-minded structure.'
    }
  ];
}
