import { Component, inject, Input, OnChanges, signal, SimpleChanges } from '@angular/core';
import { RecipeComponent } from './recipe/recipe';
import { NewRecipeComponent } from './new-recipe/new-recipe';
import { RecipesService } from './recipes.service';
import { Recipe } from './recipe/recipe.model';
import { RecipeDetailComponent } from './recipe-detail/recipe-detail';
import { EditRecipeComponent } from './edit-recipe/edit-recipe';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-recipes',
  imports: [
    RecipeComponent,
    NewRecipeComponent,
    RecipeDetailComponent,
    EditRecipeComponent,
    FormsModule,
  ],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class RecipesComponent implements OnChanges {
  @Input({ required: true }) categoryId!: number;
  @Input({ required: true }) name?: string;
  @Input({ required: true }) categoryDescription?: string;
  isAddingRecipe = false;
  isEditingRecipe = false;
  searchQuery = '';
  selectedStatus = '';
  selectedRecipe: Recipe | null = null;
  recipes = signal<Recipe[]>([]);
  private recipesService = inject(RecipesService);

  ngOnChanges(changes: SimpleChanges) {
    if (changes['categoryId']) {
      this.selectedRecipe = null;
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

  onSelectRecipe(recipe: Recipe) {
    this.selectedRecipe = recipe;
  }

  onBack() {
    this.selectedRecipe = null;
  }

  onEdit() {
    this.isEditingRecipe = true;
  }

  onCloseEditRecipe() {
    this.isEditingRecipe = false;
    this.selectedRecipe = null;
    this.loadRecipes();
  }

  onSearch() {
    if (!this.categoryId) return;
    if (!this.searchQuery && !this.selectedStatus) {
      this.loadRecipes();
      return;
    }

    this.recipesService
      .searchRecipes(this.searchQuery, this.selectedStatus, this.categoryId)
      .subscribe((data) => this.recipes.set(data));
  }

  resetView() {
    this.selectedRecipe = null;
  }
}
