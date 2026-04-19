import { Component } from '@angular/core';
import { PremiumButtonComponent } from '../../shared/components/premium-button/premium-button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [PremiumButtonComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {}
