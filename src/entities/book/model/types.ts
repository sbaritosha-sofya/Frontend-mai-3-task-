export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  price: number;
  year: number;
  pages: number;
  description: string;
  rating: number;
  inStock: boolean;
  oldPrice?: number;
}
