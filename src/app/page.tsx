'use client';

import { useState } from 'react';
import SearchForm from '@/components/SearchForm';
import SearchResults from '@/components/SearchResults';
import ErrorBoundary from '@/components/ErrorBoundary';
import { SearchResponse } from '@/types/books';

export default function Home() {
  const [searchResult, setSearchResult] = useState<SearchResponse | null>(null);

  const handleSearch = (result: SearchResponse) => {
    setSearchResult(result);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ErrorBoundary>
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-3xl font-bold text-center mb-8">Book Search</h1>
          
          <SearchForm onSearch={handleSearch} />
          <SearchResults result={searchResult} />
        </div>
      </ErrorBoundary>
    </div>
  );
}
