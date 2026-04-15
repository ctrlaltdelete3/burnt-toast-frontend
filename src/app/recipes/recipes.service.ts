import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NewRecipeData, Recipe } from './recipe/recipe.model';
@Injectable({ providedIn: 'root' })
export class RecipesService {
  private httpClient = inject(HttpClient);
  getRecipes(categoryId: number) {
    return this.httpClient.get<Recipe[]>(`/api/categories/${categoryId}/recipes`);
  }
  addRecipe(categoryId: number, data: NewRecipeData) {
    return this.httpClient.post<Recipe>(`/api/categories/${categoryId}/recipes`, data);
  }
  updateRecipe(id: number, data: NewRecipeData) {
    return this.httpClient.put<Recipe>(`/api/recipes/${id}`, data);
  }
  removeRecipe(id: number) {
    return this.httpClient.delete<void>(`/api/recipes/${id}`);
  }
}
