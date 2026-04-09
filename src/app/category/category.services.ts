import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category } from './category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private httpClient = inject(HttpClient);

  getCategories() {
    return this.httpClient.get<Category[]>('/api/categories');
  }

  createCategory(data: { name: string; description: string }) {
    return this.httpClient.post<Category>('/api/categories', data);
  }

  deleteCategory(id: number) {
    return this.httpClient.delete<void>(`/api/categories/${id}`);
  }
}
