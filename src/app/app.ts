import { Component } from '@angular/core';
import { Padre } from './padre/padre';

@Component({
  selector: 'app-root',
  imports : [Padre],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  nombre: string = 'Juan Pablo';
}
