import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { CategoriesComponent } from './categories/categories';
import { DUMMY_CATEGORIES } from './dummy-categories';
import { RecipesComponent } from './recipes/recipes';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CategoriesComponent, RecipesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  categories = DUMMY_CATEGORIES;
  selectedCategoryId = 'c1';

  get selectedCategory() {
    return this.categories.find((category) => category.id === this.selectedCategoryId)!;
  }
  //TODO: check the flow
  onSelectCategory(id: string) {
    this.selectedCategoryId = id;
  }
}
