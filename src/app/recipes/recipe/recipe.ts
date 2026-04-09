import { Component, inject, Input } from '@angular/core';
import { type Recipe } from './recipe.model';
import { CardComponent } from '../../shared/card/card';
import { RecipesService } from '../recipes.service';
@Component({
  selector: 'app-recipe',
  imports: [CardComponent],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class RecipeComponent {
  @Input({ required: true }) recipe!: Recipe;
  private recipeService = inject(RecipesService);

  onDelete() {
    this.recipeService.removeRecipe(this.recipe.id).subscribe();
  }
}
