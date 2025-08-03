import { SearchResponse } from '@/types/books';
import BookCard from './BookCard';

interface SearchResultsProps {
  result: SearchResponse | null;
}

export default function SearchResults({ result }: SearchResultsProps) {
  if (!result) return null;

  return (
    <div>
      {result.totalItems > 0 && (
        <div className="text-center mb-6">
          <p className="text-gray-600">
            Found {result.totalItems} result{result.totalItems !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.items.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {result.items.length === 0 && result.totalItems === 0 && (
        <div className="text-center text-gray-500">
          No books found. Try a different search term.
        </div>
      )}
    </div>
  );
} 