import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipesService } from '../recipes.service';
@Component({
  selector: 'app-new-recipe',
  imports: [FormsModule],
  templateUrl: './new-recipe.html',
  styleUrl: './new-recipe.css',
})
export class NewRecipeComponent {
  @Input({ required: true }) categoryId!: number;
  @Output() ifClose = new EventEmitter();
  enteredTitle = '';
  enteredUrl = '';
  enteredNotes = '';
  enteredStatus: 'WANT_TO_TRY' | 'TRIED' | 'FAVORITE' = 'WANT_TO_TRY';

  private recipesService = inject(RecipesService);
  onCancel() {
    this.ifClose.emit();
  }

  onSubmit() {
    this.recipesService
      .addRecipe(this.categoryId, {
        title: this.enteredTitle,
        url: this.enteredUrl,
        notes: this.enteredNotes,
        status: this.enteredStatus,
      })
      .subscribe({
        next: () => this.ifClose.emit(),
        error: (error) => console.error('An error occurred while adding new recipe: ', error),
      });
  }
}
