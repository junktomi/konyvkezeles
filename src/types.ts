export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
  isAvailable: boolean;
  rating: number;
  coverColor: string;
}

export const CATEGORIES = ['Fantasy', 'Sci-fi', 'Krimi', 'Történelmi'];

export const API_URL = 'http://localhost:3000/books';
