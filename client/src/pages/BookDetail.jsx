import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        if (!API_URL) throw new Error('API URL is not configured.');

        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (response.status === 404) throw new Error('This book could not be found.');
        if (!response.ok) throw new Error(`Unable to load book (${response.status})`);

        setBook(await response.json());
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Something went wrong while loading this book.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchBook();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="detail-state" role="status">
        Loading book…
      </main>
    );
  }

  if (error) {
    return (
      <main className="detail-state" role="alert">
        <h1>Unable to show this book</h1>
        <p>{error}</p>
        <Link to="/">Back to catalog</Link>
      </main>
    );
  }

  if (!book) return null;

  return (
    <main className="book-detail">
      <Link className="back-link" to="/">← Back to catalog</Link>

      <div className="detail-layout">
        {book.coverUrl ? (
          <img className="detail-cover" src={book.coverUrl} alt={`Cover of ${book.title}`} />
        ) : (
          <div className="detail-cover cover-placeholder">{book.title}</div>
        )}

        <section className="detail-copy">
          {book.genre?.name && <p className="eyebrow">{book.genre.name}</p>}
          <h1>{book.title}</h1>
          <p className="detail-author">By {book.author}</p>

          {book.description && <p className="detail-description">{book.description}</p>}

          <dl className="book-facts">
            {book.isbn && (
              <>
                <dt>ISBN</dt>
                <dd>{book.isbn}</dd>
              </>
            )}
            {book.totalCopies != null && (
              <>
                <dt>Copies</dt>
                <dd>{book.totalCopies}</dd>
              </>
            )}
          </dl>
        </section>
      </div>
    </main>
  );
}
