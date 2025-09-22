import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-hijo-item',
  imports: [],
  templateUrl: './hijo-item.html',
  styleUrl: './hijo-item.scss'
})
export class HijoItem {
  @Input() title: string = '';
  @Input() index: number = 0;

  @Output() onSelected: EventEmitter<string> = new EventEmitter();

  selectHijo() {
    this.onSelected.emit(this.title);
  }
}
