import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) icon!: string;
  @Input({ required: true }) name!: string;
  // @Output() choose = new EventEmitter();

  choose = output();

  get imagePath() {
    return this.icon;
  }

  onSelecCategory() {
    this.choose.emit(this.id);
  }
}
