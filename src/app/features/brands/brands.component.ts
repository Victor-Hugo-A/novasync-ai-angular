import { Component } from '@angular/core';

@Component({
  selector: 'app-brands',
  standalone: true,
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {
  brands = ['Astra', 'Vertex', 'Helio', 'Qubik', 'Nexora', 'Pulse'];
}
