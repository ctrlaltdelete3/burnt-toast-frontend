import { Component, Input, Output, EventEmitter } from '@angular/core';
import { type Category } from './category.model';

@Component({
  selector: 'app-category',
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class CategoryComponent {
  @Input({ required: true }) category!: Category;
  @Input({ required: true }) selected!: boolean;
  @Output() choose = new EventEmitter<string>();

  get imagePath() {
    return this.category.icon;
  }

  onSelecCategory() {
    this.choose.emit(this.category.id);
  }
}
