import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { CategoryComponent } from './category/category';
import { DUMMY_CATEGORIES } from './dummy-categories';
import { RecipesComponent } from './recipes/recipes';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CategoryComponent, RecipesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  categories = DUMMY_CATEGORIES;
  selectedCategoryId?: string;

  get selectedCategory() {
    return this.categories.find((category) => category.id === this.selectedCategoryId);
  }

  onSelectCategory(id: string) {
    this.selectedCategoryId = id;
  }
}
