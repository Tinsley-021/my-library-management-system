import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function BookSkeleton() {
  return (
    <div className="book-skeleton" aria-hidden="true">
      <div className="skeleton-cover" />
      <div className="skeleton-line" />
      <div className="skeleton-line short" />
    </div>
  );
}

export default function BookGrid({
  genreId = '',
  search = '',
  sortBy = 'title',
}) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        if (!API_URL) {
          throw new Error('API URL is not configured. Set VITE_API_URL in client/.env.');
        }

        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search.trim()) params.set('search', search.trim());

        const query = params.toString();
        const response = await fetch(
          `${API_URL}/books${query ? `?${query}` : ''}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Unable to load books (${response.status})`);
        }

        const data = await response.json();
        const results = Array.isArray(data) ? data : data.items ?? [];

        results.sort((a, b) =>
          String(a[sortBy] ?? '').localeCompare(String(b[sortBy] ?? ''),
            undefined,
            { sensitivity: 'base' },
          ),
        );

        setBooks(results);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Something went wrong while loading books.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchBooks();
    return () => controller.abort();
  }, [genreId, search, sortBy]);

  if (loading) {
    return (
      <div className="book-grid" aria-label="Loading books">
        {Array.from({ length: 4 }, (_, index) => (
          <BookSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message error-message" role="alert">
        <h2>We couldn’t load the catalog.</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-message">
        <h2>No books found</h2>
        <p>Try another search or choose a different genre.</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
