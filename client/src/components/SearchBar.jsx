import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 300 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => onSearch(value), delay);
    return () => clearTimeout(timeout);
  }, [value, delay, onSearch]);

  return (
    <label className="search-bar">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <span className="visually-hidden">Search by title or author</span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by title or author..."
      />
    </label>
  );
}
