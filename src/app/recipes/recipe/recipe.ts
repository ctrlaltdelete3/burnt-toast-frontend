import { Component, Input } from '@angular/core';
interface Recipe {
  id: string;
  categoryId: string;
  title: string;
  descritpion: string;
}

@Component({
  selector: 'app-recipe',
  imports: [],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css',
})
export class RecipeComponent {
  @Input({ required: true }) recipe!: Recipe;
}
