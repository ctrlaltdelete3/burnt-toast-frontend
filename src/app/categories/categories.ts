import { Component, Input, Output, EventEmitter } from '@angular/core';

// type Category = {
//   id: string;
//   name: string;
//   icon: string;
// };

interface Category {
  id: string;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  @Input({ required: true }) category!: Category;

  @Output() choose = new EventEmitter<string>();

  get imagePath() {
    return this.category.icon;
  }

  onSelecCategory() {
    this.choose.emit(this.category.id);
  }
}
