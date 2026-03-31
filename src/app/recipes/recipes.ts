import { Component, Input } from '@angular/core';
import { RecipeComponent } from './recipe/recipe';
import { NewRecipeComponent } from './new-recipe/new-recipe';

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
    },
    {
      id: 'r2',
      categoryId: 'c1',
      title: 'Slane pekarske kiflice',
      descritpion: 'Brze i ukusne slane pekarske kiflice',
    },
    {
      id: 'r3',
      categoryId: 'c5',
      title: 'Brzi cokoladni keksici',
      descritpion: 'Keksici s 3 vrste cokolade',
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
}
