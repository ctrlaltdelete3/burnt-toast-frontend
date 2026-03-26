import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  @Input({ required: true }) icon!: string;
  @Input({ required: true }) name!: string;

  get imagePath() {
    return this.icon;
  }

  onSelecCategory() {
    console.log('selected');
  }
}
