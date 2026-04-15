import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Recipe } from '../recipe/recipe.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-recipe-detail',
  imports: [DatePipe],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetailComponent {
  @Input({ required: true }) recipe!: Recipe;
  @Output() back = new EventEmitter<void>();
  @Output() edit = new EventEmitter<void>();
}
