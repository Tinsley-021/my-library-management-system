import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link
        className="book-cover-link"
        to={`/books/${book.id}`}
        aria-label={`View ${book.title}`}
      >
        {book.coverUrl ? (
          <img className="book-cover" src={book.coverUrl} alt={`Cover of ${book.title}`} />
        ) : (
          <div className="book-cover cover-placeholder">
            <span>{book.title}</span>
          </div>
        )}
      </Link>

      <h2 className="book-title">
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="book-author">{book.author}</p>
      {book.genre?.name && <p className="book-genre">{book.genre.name}</p>}
    </article>
  );
}
