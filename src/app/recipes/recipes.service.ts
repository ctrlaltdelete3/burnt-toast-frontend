import { Injectable } from '@angular/core';
import { NewRecipeData } from './recipe/recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipesService {
  private recipes = [
    {
      id: 'r1',
      categoryId: 'c1',
      title: 'Slane kiflice',
      descritpion: 'Brze i ukusne slane kiflice',
      createdAt: new Date('2024-06-01T10:00:00'),
    },
    {
      id: 'r2',
      categoryId: 'c1',
      title: 'Slane pekarske kiflice',
      descritpion: 'Brze i ukusne slane pekarske kiflice',
      createdAt: new Date('2024-11-01T10:00:00'),
    },
    {
      id: 'r3',
      categoryId: 'c5',
      title: 'Brzi cokoladni keksici',
      descritpion: 'Keksici s 3 vrste cokolade',
      createdAt: new Date('2024-02-01T10:00:00'),
    },
  ];

  constructor() {
    const recipes = localStorage.getItem('recipes');
    if (recipes) {
      const parsedRecipes = JSON.parse(recipes);
      if (parsedRecipes.length > 0) {
        this.recipes = parsedRecipes;
      }
    }
  }
  getCategoryRecepies(categoryId: string) {
    return this.recipes.filter((recipe) => recipe.categoryId === categoryId);
  }

  addRecipe(recipeData: NewRecipeData, categoryId: string) {
    this.recipes.push({
      id: Math.random().toString(),
      categoryId: categoryId,
      title: recipeData.title,
      descritpion: recipeData.descritpion,
      createdAt: new Date(),
    });
    this.saveRecipes();
  }

  removeRecipe(id: string) {
    this.recipes = this.recipes.filter((recipe) => recipe.id !== id);
    this.saveRecipes();
  }

  private saveRecipes() {
    localStorage.setItem('recipes', JSON.stringify(this.recipes));
  }
}
