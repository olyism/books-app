import { Book } from '@/types/books';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
      <div className="flex gap-4">
        {book.imageUrl && (
          <img
            src={book.imageUrl}
            alt={book.title}
            className="w-16 h-24 object-cover rounded"
          />
        )}
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {book.title}
          </h3>
          {book.authors && (
            <p className="text-gray-600 text-sm mb-2">
              by {book.authors.join(', ')}
            </p>
          )}
          {book.publishedDate && (
            <p className="text-gray-500 text-xs mb-2">
              Published: {book.publishedDate}
            </p>
          )}
          {book.averageRating && (
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-500">★</span>
              <span className="text-sm text-gray-600">
                {book.averageRating.toFixed(1)}
                {book.ratingsCount && ` (${book.ratingsCount} ratings)`}
              </span>
            </div>
          )}
          {book.description && (
            <p className="text-gray-700 text-sm line-clamp-3">
              {book.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
} 