export type RecipeStatus = 'WANT_TO_TRY' | 'TRIED' | 'FAVORITE';

export interface Tag {
  id: number;
  name: string;
}

export interface Recipe {
  id: number;
  title: string;
  url: string;
  notes: string;
  categoryId: number;
  status: RecipeStatus;
  cookingTime?: number;
  rating?: number;
  createdAt: string;
  tags: Tag[];
  thumbnailUrl?: string;
}

export interface NewRecipeData {
  title: string;
  url: string;
  notes: string;
  status: RecipeStatus;
  rating?: number;
  cookingTime?: number;
}
