import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { Category } from '../category/category.model';
import { CategoryService } from '../category/category.services';
import { CategoryComponent } from '../category/category';
import { RecipesComponent } from '../recipes/recipes';
@Component({
  selector: 'app-home',
  imports: [CategoryComponent, RecipesComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private categoryService = inject(CategoryService);
  @ViewChild(RecipesComponent) recipesComponent?: RecipesComponent;
  categories = signal<Category[]>([]);
  selectedCategoryId?: number;

  get selectedCategory() {
    return this.categories().find((category) => category.id === this.selectedCategoryId);
  }

  ngOnInit() {
    this.categoryService.getCategories().subscribe({
      next: (data) => this.categories.set(data),
      error: (error) => console.error('An error occurred while getting categories: ', error),
    });
  }

  onSelectCategory(id: number) {
    this.selectedCategoryId = id;
    this.recipesComponent?.resetView();
  }
}
