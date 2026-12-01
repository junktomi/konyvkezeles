import { useEffect, useState } from 'react';
import BookCard from './components/BookCard';
import { API_URL, type Book } from './types';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadBooks() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data: Book[] = await response.json();
      setBooks(data);
      setError(null);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'ismeretlen hiba';
      setError(`Nem sikerült betölteni a könyveket: ${reason}`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="container py-4">
      <h1 className="mb-4">Könyvtár</h1>

      {loading && (
        <div className="d-flex align-items-center gap-2">
          <div className="spinner-border text-primary" role="status" />
          <span>Betöltés...</span>
        </div>
      )}

      {!loading && error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && books.length === 0 && (
        <div className="alert alert-info">Nincs megjeleníthető könyv.</div>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {books.map((book) => (
            <div className="col" key={book.id}>
              <BookCard book={book} onSaved={loadBooks} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
