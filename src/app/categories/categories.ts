import { Component, computed, signal } from '@angular/core';
import { DUMMY_CATEGORIES } from '../dummy-categories';

const randomIndex = Math.floor(Math.random() * DUMMY_CATEGORIES.length);

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  selectedCategory = signal(DUMMY_CATEGORIES[randomIndex]);
  imagePath = computed(() => this.selectedCategory().icon);

  onSelecCategory() {
    this.selectedCategory.set(DUMMY_CATEGORIES[randomIndex]);
  }
}
