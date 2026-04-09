import { Component, inject, OnInit } from '@angular/core';
import { HeaderComponent } from './header/header';
import { CategoryComponent } from './category/category';
import { RecipesComponent } from './recipes/recipes';
import { CategoryService } from './category/category.services';
import { Category } from './category/category.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CategoryComponent, RecipesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private categoryService = inject(CategoryService);
  categories: Category[] = [];
  selectedCategoryId?: number;

  get selectedCategory() {
    return this.categories.find((category) => category.id === this.selectedCategoryId);
  }

  ngOnInit() {
    this.categoryService.getCategories().subscribe({
      next: (data) => (this.categories = data),
      error: (error) => console.error('An error occurred while getting categories: ', error),
    });
  }

  onSelectCategory(id: number) {
    this.selectedCategoryId = id;
  }
}
