import { Component } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-roadmap',
  standalone: true,
  imports: [SectionHeaderComponent],
  templateUrl: './roadmap.component.html',
  styleUrl: './roadmap.component.css'
})
export class RoadmapComponent {
  steps = [
    'Discover the product vision',
    'Design the interaction system',
    'Create refined motion patterns',
    'Optimize responsiveness and performance'
  ];
}
