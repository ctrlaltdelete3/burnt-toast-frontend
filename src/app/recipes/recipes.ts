import { Component, inject, Input, OnInit } from '@angular/core';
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
export class RecipesComponent implements OnInit {
  @Input({ required: true }) categoryId!: number;
  @Input({ required: true }) name?: string;
  isAddingRecipe = false;
  recipes: Recipe[] = [];
  private recipesService = inject(RecipesService);

  ngOnInit() {
    this.recipesService.getRecipes(this.categoryId).subscribe({
      next: (data) => (this.recipes = data),
      error: (error) => console.error('Error with getting the recipes: ', error),
    });
  }

  onStartAddRecipe() {
    this.isAddingRecipe = true;
  }

  onCloseAddRecipe() {
    this.isAddingRecipe = false;
  }
}
