export interface Recipe {
  id: string;
  categoryId: string;
  title: string;
  descritpion: string;
  createdAt: Date;
}

export interface NewRecipeData {
  title: string;
  descritpion: string;
}
