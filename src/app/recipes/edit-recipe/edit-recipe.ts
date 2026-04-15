import { Component, EventEmitter, inject, Input, OnInit, Output, output } from '@angular/core';
import { NewRecipeData, Recipe } from '../recipe/recipe.model';
import { RecipesService } from '../recipes.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-recipe',
  imports: [FormsModule],
  templateUrl: './edit-recipe.html',
  styleUrl: './edit-recipe.css',
})
export class EditRecipeComponent implements OnInit {
  @Input({ required: true }) recipe!: Recipe;
  @Output() ifClose = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  formData: NewRecipeData = {
    title: '',
    url: '',
    notes: '',
    status: 'WANT_TO_TRY',
  };

  private recipesService = inject(RecipesService);

  ngOnInit() {
    this.formData = {
      title: this.recipe.title,
      url: this.recipe.url ?? '',
      notes: this.recipe.notes ?? '',
      status: this.recipe.status,
      cookingTime: this.recipe.cookingTime,
      rating: this.recipe.rating,
    };
  }

  onCancel() {
    this.ifClose.emit();
  }

  onSubmit() {
    this.recipesService.updateRecipe(this.recipe.id, this.formData).subscribe({
      next: () => this.saved.emit(),
      error: (error) => console.error('Error updating recipe: ', error),
    });
  }
}
