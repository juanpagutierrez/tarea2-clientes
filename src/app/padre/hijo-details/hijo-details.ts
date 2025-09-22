import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hijo-details',
  standalone: true, 
  templateUrl: './hijo-details.html',
  styleUrls: ['./hijo-details.scss']
})
export class HijoDetails {
  @Input() title: string | null = null;   // <-- aquí
  @Output() back: EventEmitter<void> = new EventEmitter();

  goBack() {
    this.back.emit();
  }
}

