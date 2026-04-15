import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { type Recipe } from './recipe.model';
import { CardComponent } from '../../shared/card/card';
import { RecipesService } from '../recipes.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-recipe',
  imports: [CardComponent, DatePipe],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class RecipeComponent {
  @Input({ required: true }) recipe!: Recipe;
  @Output() deleted = new EventEmitter<void>();
  @Output() selected = new EventEmitter<Recipe>();
  private recipeService = inject(RecipesService);

  onDelete() {
    this.recipeService.removeRecipe(this.recipe.id).subscribe({
      next: () => this.deleted.emit(),
      error: (error) => console.error('Error deleting recipe: ', error),
    });
  }

  onTryItOut() {
    this.selected.emit(this.recipe);
  }
}
