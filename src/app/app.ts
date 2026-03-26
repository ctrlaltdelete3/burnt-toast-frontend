import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { CategoriesComponent } from './categories/categories';
import { DUMMY_CATEGORIES } from './dummy-categories';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CategoriesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  categories = DUMMY_CATEGORIES;

  //TODO: check the flow
  onSelectCategory(id: string) {
    console.log('Selected category: ' + id);
  }
}
