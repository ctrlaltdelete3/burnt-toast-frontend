import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type Recipe } from './recipe.model';

@Component({
  selector: 'app-recipe',
  imports: [],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class RecipeComponent {
  @Input({ required: true }) recipe!: Recipe;
  @Output() delete = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.recipe.id);
  }
}
