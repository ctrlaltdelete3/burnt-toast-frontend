import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { type Recipe } from './recipe.model';
import { CardComponent } from '../../shared/card/card';

@Component({
  selector: 'app-recipe',
  imports: [CardComponent, DatePipe],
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
