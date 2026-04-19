import { Component } from '@angular/core';
import { PremiumButtonComponent } from '../../shared/components/premium-button/premium-button.component';

@Component({
  selector: 'app-cta',
  standalone: true,
  imports: [PremiumButtonComponent],
  templateUrl: './cta.component.html',
  styleUrl: './cta.component.css'
})
export class CtaComponent {}
