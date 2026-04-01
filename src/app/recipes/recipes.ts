import { Component, Input } from '@angular/core';
import { RecipeComponent } from './recipe/recipe';
import { NewRecipeComponent } from './new-recipe/new-recipe';
import { RecipesService } from './recipes.service';
@Component({
  selector: 'app-recipes',
  imports: [RecipeComponent, NewRecipeComponent],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class RecipesComponent {
  @Input({ required: true }) categoryId!: string;
  @Input({ required: true }) name?: string;
  isAddingRecipe = false;

  constructor(private recipesService: RecipesService) {}

  get selectedCategoryRecipes() {
    return this.recipesService.getCategoryRecepies(this.categoryId);
  }

  onStartAddRecipe() {
    this.isAddingRecipe = true;
  }

  onCloseAddRecipe() {
    this.isAddingRecipe = false;
  }
}
