export interface Note {
  id: string;
  title: string;
  content: string;

  categoryId?: string;

  tags: string[];

  isFavorite: boolean;

  createdAt: Date;
  updatedAt: Date;
}