import { useEffect, useState } from 'react';
import { getReviews, createReview, updateReview, deleteReview } from '../api';

const EMPTY_FORM = { author: '', rating: '5', comment: '' };

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Se execută la afișare și ori de câte ori se schimbă productId.
  useEffect(() => {
    setLoading(true);
    setError('');
    setEditingId(null);
    setForm(EMPTY_FORM);
    getReviews(productId)
      .then(setReviews)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [productId]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEdit(review) {
    setEditingId(review.id);
    setError('');
    setForm({
      author: review.author,
      rating: String(review.rating),
      comment: review.comment || '',
    });
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccessMsg('');

    const payload = {
      author: form.author,
      rating: Number(form.rating),
      comment: form.comment,
      productId: Number(productId),
    };

    try {
      if (editingId !== null) {
        const updated = await updateReview(editingId, payload);
        setReviews((list) => list.map((r) => (r.id === editingId ? updated : r)));
        setEditingId(null);
      } else {
        const created = await createReview(payload);
        setReviews((list) => [created, ...list]); // recenzia nouă apare prima
      }
      setForm(EMPTY_FORM);
      setSuccessMsg('Mulțumim pentru recenzie!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Sigur ștergeți această recenzie?')) return;
    try {
      await deleteReview(id);
      setReviews((list) => list.filter((r) => r.id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  // Exercițiul 1: nota medie cu o zecimală
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <section className="reviews">
      <h2>Recenzii ({reviews.length})</h2>
      {!loading && averageRating && (
        <p className="review-average">
          Nota medie: <strong>{averageRating}</strong> din 5
        </p>
      )}
      {loading && <p>Se încarcă recenziile...</p>}
      {error && <p className="error">{error}</p>}
      {successMsg && <p className="success">{successMsg}</p>}
      {!loading && reviews.length === 0 && <p>Nu există încă recenzii.</p>}

      <ul className="review-list">
        {reviews.map((r) => (
          <li key={r.id}>
            <strong>{r.author}</strong>{' '}
            <span
              className="stars"
              role="img"
              aria-label={`${r.rating} din 5 stele`}
            >
              {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
            </span>
            <small> · {r.createdAt}</small>
            {r.comment && <p>{r.comment}</p>}
            <div className="review-actions">
              <button type="button" onClick={() => handleEdit(r)}>
                Editează
              </button>
              <button type="button" onClick={() => handleDelete(r.id)}>
                Șterge
              </button>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <h3>{editingId !== null ? 'Editați recenzia' : 'Adăugați o recenzie'}</h3>
        <label>
          Numele vostru
          <input
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Nota
          <select name="rating" value={form.rating} onChange={handleChange}>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          Comentariu (opțional)
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
            rows={3}
          />
        </label>
        <div className="review-actions">
          <button type="submit" disabled={saving}>
            {saving
              ? 'Se trimite...'
              : editingId !== null
                ? 'Salvează modificările'
                : 'Trimite recenzia'}
          </button>
          {editingId !== null && (
            <button type="button" onClick={handleCancelEdit}>
              Renunță
            </button>
          )}
        </div>
      </form>
    </section>
  );
}