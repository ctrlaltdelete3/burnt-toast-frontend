import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-recipe',
  imports: [FormsModule],
  templateUrl: './new-recipe.html',
  styleUrl: './new-recipe.css',
})
export class NewRecipeComponent {
  @Output() ifCancel = new EventEmitter();
  enteredTitle = signal('');
  enteredDescription = signal('');
  enteredCategpryId = signal('');

  onCancel() {
    this.ifCancel.emit();
  }
}
