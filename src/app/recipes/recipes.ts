import { Component, Input } from '@angular/core';
import { RecipeComponent } from './recipe/recipe';
import { NewRecipeComponent } from './new-recipe/new-recipe';
import { NewRecipeData } from './recipe/recipe.model';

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

  recipes = [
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

  get selectedCategoryRecipes() {
    return this.recipes.filter((recipe) => recipe.categoryId === this.categoryId);
  }

  onDeleteRecipe(id: string) {
    this.recipes = this.recipes.filter((recipe) => recipe.id !== id);
  }

  onStartAddRecipe() {
    this.isAddingRecipe = true;
  }

  onCancelAddRecipe() {
    this.isAddingRecipe = false;
  }

  onAddRecipe(taskData: NewRecipeData) {
    this.recipes.push({
      id: Math.random().toString(),
      categoryId: this.categoryId,
      title: taskData.title,
      descritpion: taskData.descritpion,
      createdAt: new Date(),
    });
    this.isAddingRecipe = false;
  }
}
