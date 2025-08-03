'use client';

import { useTransition } from 'react';
import { searchBooksAction } from '@/app/actions/search';
import { SearchResponse } from '@/types/books';
import { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface SearchFormProps {
  onSearch: (result: SearchResponse) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    const query = formData.get('query') as string;
    
    if (!query.trim()) return;

    setError(null);
    
    startTransition(async () => {
      try {
        const result = await searchBooksAction(query);
        onSearch(result);
      } catch (err) {
        setError('Failed to search books. Please try again.');
        console.error('Search error:', err);
      }
    });
  };

  return (
    <div className="mb-8">
      <form action={handleSubmit} className="mb-4">
        <div className="flex gap-4 max-w-2xl mx-auto">
          <input
            type="text"
            name="query"
            placeholder="Search for books..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isPending}
          />
          <button
            type="submit"
            disabled={isPending}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {isPending && <LoadingSpinner />}

      {error && (
        <div className="text-red-600 text-center mb-4">{error}</div>
      )}
    </div>
  );
} 