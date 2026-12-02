import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API_URL = import.meta.env.VITE_API_URL;

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Could not load genres');

        const data = await response.json();
        setGenres(Array.isArray(data) ? data : data.items ?? []);
      } catch (error) {
        if (error.name !== 'AbortError') setGenreError(error.message);
      }
    }

    loadGenres();
    return () => controller.abort();
  }, []);

  return (
    <main className="catalog">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">A world of stories awaits</p>
          <h1>Find your next favorite.</h1>
        </div>
        <span className="catalog-count-label">Explore the catalog</span>
      </div>

      <div className="catalog-tools">
        <SearchBar onSearch={setSearch} />
        <label className="sort-control">
          <span>Sort:</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
      </div>

      <section id="genres" className="genre-section" aria-label="Filter by genre">
        <div className="genre-list">
          <button
            className={`genre-chip ${genreId === '' ? 'active' : ''}`}
            type="button"
            onClick={() => setGenreId('')}
          >
            All
          </button>

          {genres.map((genre) => (
            <button
              className={`genre-chip ${genreId === genre.id ? 'active' : ''}`}
              key={genre.id}
              type="button"
              onClick={() => setGenreId(genre.id)}
            >
              {genre.name}
            </button>
          ))}
        </div>
        {genreError && <p className="inline-error">{genreError}</p>}
      </section>

      <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
    </main>
  );
}
