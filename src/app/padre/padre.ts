import { Component, signal } from '@angular/core';
import { HijoItem } from './hijo-item/hijo-item';
import { HijoDetails } from './hijo-details/hijo-details';

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [HijoItem, HijoDetails],
  templateUrl: './padre.html',
  styleUrl: './padre.scss'
})
export class Padre {
  hijos = signal<string[]>([
    'Max Verstappen',
    'Oscar Piastri',
    'Charles Leclerc',
    'Ayrton Senna',
    'Sebastian Vettel',
    'Lewis Hamilton',
    'Fernando Alonso',
    'Jenson Button',
    'Kimi Raikkonen',
    'Nico Rosberg',
    'Valtteri Bottas',
    'George Russell',
    'Lando Norris',
    'Daniel Ricciardo',
    'Sergio Perez',
    'Carlos Sainz',
    'Pierre Gasly',
    'Yuki Tsunoda',
    'Lance Stroll',
    'Felipe Massa'
  ]);
  selectedHijo = signal<string | null>(null);

  handleHijoSelected(nombre: string) {
    this.selectedHijo.set(nombre);
  }

  backToList() {
    this.selectedHijo.set(null);
  }
}
