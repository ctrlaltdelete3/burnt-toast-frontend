import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header';
import { CategoriesComponent } from './categories/categories';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CategoriesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('burnt-toast-frontend');
}
