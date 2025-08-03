export interface Book {
  id: string;
  title: string;
  authors?: string[];
  description?: string;
  imageUrl?: string;
  publishedDate?: string;
  pageCount?: number;
  categories?: string[];
  averageRating?: number;
  ratingsCount?: number;
}

export interface SearchResponse {
  items: Book[];
  totalItems: number;
} 