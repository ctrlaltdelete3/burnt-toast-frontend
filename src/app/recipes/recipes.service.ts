import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NewRecipeData, Recipe } from './recipe/recipe.model';
import { Observable } from 'rxjs';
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

  //TODO: NOTE - need to implement tags and search by tags as well!
  searchRecipes(query: string, status: string, categoryId: number): Observable<Recipe[]> {
    return this.httpClient.get<Recipe[]>('/api/recipes/search', {
      params: { query, status, categoryId },
    });
  }
}
