import { useState } from 'react';
import { API_URL, CATEGORIES, type Book } from '../types';

interface BookCardProps {
  book: Book;
  onSaved: () => Promise<void>;
}

type Feedback = { type: 'success' | 'danger'; message: string } | null;

function BookCard({ book, onSaved }: BookCardProps) {
  // A szerkesztett (még nem mentett) példány – a kártya ezt jeleníti meg
  const [draft, setDraft] = useState<Book>(book);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(book);

  function update<K extends keyof Book>(field: K, value: Book[K]) {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setFeedback(null);
  }

  async function handleSave() {
    if (draft.title.trim() === '' || draft.author.trim() === '') {
      setFeedback({ type: 'danger', message: 'A cím és a szerző nem lehet üres.' });
      return;
    }
    if (!Number.isInteger(draft.year)) {
      setFeedback({ type: 'danger', message: 'Adj meg érvényes évszámot.' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const response = await fetch(`${API_URL}/${book.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      await onSaved();
      setFeedback({ type: 'success', message: 'Sikeres mentés!' });
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'ismeretlen hiba';
      setFeedback({ type: 'danger', message: `Sikertelen mentés (${reason}).` });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card h-100 shadow-sm book-card" style={{ borderColor: draft.coverColor }}>
      <div
        className="card-header d-flex justify-content-between align-items-center text-white"
        style={{ backgroundColor: draft.coverColor }}
      >
        <span className="fw-semibold text-truncate">#{book.id} {draft.title || 'Névtelen'}</span>
        {draft.rating >= 8 && <span className="badge bg-warning text-dark">Népszerű</span>}
      </div>

      <div className="card-body">
        <div className="mb-2">
          {draft.isAvailable ? (
            <span className="fw-bold text-success">Kölcsönözhető</span>
          ) : (
            <span className="fw-bold text-danger">Kikölcsönözve</span>
          )}
          {isDirty && <span className="badge bg-secondary ms-2">Nem mentett változás</span>}
        </div>

        <div className="mb-2">
          <label className="form-label small mb-0" htmlFor={`title-${book.id}`}>Cím</label>
          <input
            id={`title-${book.id}`}
            type="text"
            className="form-control form-control-sm"
            value={draft.title}
            onChange={(e) => update('title', e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label className="form-label small mb-0" htmlFor={`author-${book.id}`}>Szerző</label>
          <input
            id={`author-${book.id}`}
            type="text"
            className="form-control form-control-sm"
            value={draft.author}
            onChange={(e) => update('author', e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label className="form-label small mb-0" htmlFor={`year-${book.id}`}>Kiadás éve</label>
          <input
            id={`year-${book.id}`}
            type="number"
            className="form-control form-control-sm"
            value={Number.isNaN(draft.year) ? '' : draft.year}
            onChange={(e) => update('year', e.target.valueAsNumber)}
          />
        </div>

        <fieldset className="mb-2">
          <legend className="form-label small mb-0 fs-6">Kategória</legend>
          {CATEGORIES.map((cat) => (
            <div className="form-check form-check-inline" key={cat}>
              <input
                id={`cat-${book.id}-${cat}`}
                type="radio"
                className="form-check-input"
                name={`category-${book.id}`}
                value={cat}
                checked={draft.category === cat}
                onChange={() => update('category', cat)}
              />
              <label className="form-check-label small" htmlFor={`cat-${book.id}-${cat}`}>{cat}</label>
            </div>
          ))}
        </fieldset>

        <div className="form-check mb-2">
          <input
            id={`avail-${book.id}`}
            type="checkbox"
            className="form-check-input"
            checked={draft.isAvailable}
            onChange={(e) => update('isAvailable', e.target.checked)}
          />
          <label className="form-check-label small" htmlFor={`avail-${book.id}`}>Kölcsönözhető</label>
        </div>

        <div className="mb-2">
          <label className="form-label small mb-0" htmlFor={`rating-${book.id}`}>
            Értékelés: <strong>{draft.rating}</strong>/10
          </label>
          <input
            id={`rating-${book.id}`}
            type="range"
            className="form-range"
            min={1}
            max={10}
            step={1}
            value={draft.rating}
            onChange={(e) => update('rating', Number(e.target.value))}
          />
        </div>

        <div className="mb-2 d-flex align-items-center gap-2">
          <label className="form-label small mb-0" htmlFor={`color-${book.id}`}>Borító színe</label>
          <input
            id={`color-${book.id}`}
            type="color"
            className="form-control form-control-color form-control-sm"
            value={draft.coverColor}
            onChange={(e) => update('coverColor', e.target.value)}
          />
        </div>

        {feedback && (
          <div className={`alert alert-${feedback.type} py-1 px-2 small mb-0`} role="alert">
            {feedback.message}
          </div>
        )}
      </div>

      <div className="card-footer bg-transparent border-0 pb-3">
        <button
          type="button"
          className="btn btn-primary w-100"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Mentés...' : 'Mentés'}
        </button>
      </div>
    </div>
  );
}

export default BookCard;
