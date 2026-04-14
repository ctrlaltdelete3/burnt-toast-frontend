import { Component, inject, Input, OnChanges, signal, SimpleChanges } from '@angular/core';
import { RecipeComponent } from './recipe/recipe';
import { NewRecipeComponent } from './new-recipe/new-recipe';
import { RecipesService } from './recipes.service';
import { Recipe } from './recipe/recipe.model';
@Component({
  selector: 'app-recipes',
  imports: [RecipeComponent, NewRecipeComponent],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class RecipesComponent implements OnChanges {
  @Input({ required: true }) categoryId!: number;
  @Input({ required: true }) name?: string;
  @Input({ required: true }) categoryDescription?: string;
  isAddingRecipe = false;
  recipes = signal<Recipe[]>([]);
  private recipesService = inject(RecipesService);

  ngOnChanges(changes: SimpleChanges) {
    if (changes['categoryId']) {
      this.loadRecipes();
    }
  }

  onStartAddRecipe() {
    this.isAddingRecipe = true;
  }

  onCloseAddRecipe() {
    this.isAddingRecipe = false;
    this.loadRecipes();
  }

  loadRecipes() {
    this.recipesService.getRecipes(this.categoryId).subscribe({
      next: (data) => this.recipes.set(data),
      error: (error) => console.error('Error with getting the recipes: ', error),
    });
  }
}
