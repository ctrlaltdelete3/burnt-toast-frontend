import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class CategoriesComponent {
  // @Input({ required: true }) icon!: string;
  // @Input({ required: true }) name!: string;
  icon = input.required<string>();
  name = input.required<string>();

  imagePath = computed(() => {
    return this.icon();
  });

  onSelecCategory() {
    console.log('selected');
  }
}
