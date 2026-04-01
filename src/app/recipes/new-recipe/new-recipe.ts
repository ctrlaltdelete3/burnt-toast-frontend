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
  @Input({ required: true }) categoryId!: string;
  @Output() ifClose = new EventEmitter();
  enteredTitle = '';
  enteredDescription = '';
  private recipesService = inject(RecipesService);
  onCancel() {
    this.ifClose.emit();
  }

  onSubmit() {
    this.recipesService.addRecipe(
      {
        title: this.enteredTitle,
        descritpion: this.enteredDescription,
      },
      this.categoryId,
    );
    this.ifClose.emit();
  }
}
