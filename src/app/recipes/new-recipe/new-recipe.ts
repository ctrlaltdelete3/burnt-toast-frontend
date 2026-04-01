import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewRecipeData } from '../recipe/recipe.model';

@Component({
  selector: 'app-new-recipe',
  imports: [FormsModule],
  templateUrl: './new-recipe.html',
  styleUrl: './new-recipe.css',
})
export class NewRecipeComponent {
  @Output() ifCancel = new EventEmitter();
  @Output() add = new EventEmitter<NewRecipeData>();
  enteredTitle = '';
  enteredDescription = '';

  onCancel() {
    this.ifCancel.emit();
  }

  onSubmit() {
    this.add.emit({
      title: this.enteredTitle,
      descritpion: this.enteredDescription,
    });
  }
}
