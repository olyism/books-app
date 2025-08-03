'use server';

import { SearchResponse } from '@/types/books';

const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1';

async function searchBooks(query: string, maxResults: number = 20): Promise<SearchResponse> {
  try {
    const response = await fetch(
      `${GOOGLE_BOOKS_API_BASE}/volumes?q=${encodeURIComponent(query)}&maxResults=${maxResults}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    const books = data.items?.map((item: any) => ({
      id: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors,
      description: item.volumeInfo.description,
      imageUrl: item.volumeInfo.imageLinks?.thumbnail,
      publishedDate: item.volumeInfo.publishedDate,
      pageCount: item.volumeInfo.pageCount,
      categories: item.volumeInfo.categories,
      averageRating: item.volumeInfo.averageRating,
      ratingsCount: item.volumeInfo.ratingsCount,
    })) || [];

    return {
      items: books,
      totalItems: data.totalItems || 0,
    };
  } catch (error) {
    console.error('Error searching books:', error);
    throw error;
  }
}

export async function searchBooksAction(query: string): Promise<SearchResponse> {
  if (!query.trim()) {
    throw new Error('Query is required');
  }

  return await searchBooks(query);
} 