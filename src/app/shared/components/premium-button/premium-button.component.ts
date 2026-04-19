import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-premium-button',
  standalone: true,
  templateUrl: './premium-button.component.html',
  styleUrl: './premium-button.component.css'
})
export class PremiumButtonComponent {
  @Input() label = 'Get Started';
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() href: string | null = null;
  @Input() ariaLabel = '';
}
