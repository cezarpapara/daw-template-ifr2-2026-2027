import { useEffect, useState } from 'react';
import { getReviews, createReview, deleteReview } from '../api';

const EMPTY_FORM = { author: '', rating: '5', comment: '' };

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getReviews(productId)
      .then(setReviews)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [productId]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setFieldErrors({});
    setSuccess('');

    try {
      const created = await createReview({
        author: form.author,
        rating: Number(form.rating),
        comment: form.comment,
        productId: Number(productId),
      });
      setReviews((list) => [created, ...list]);
      setForm(EMPTY_FORM);
      setSuccess('Mulțumim pentru recenzie!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message);
      setFieldErrors(err.fields || {});
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Sigur ștergeți această recenzie?')) return;

    try {
      await deleteReview(id);
      setReviews((list) => list.filter((r) => r.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : null;

  return (
    <section className="reviews">
      <h2>Ce spun cumpărătorii ({reviews.length})</h2>
      {average && <p>Nota medie: {average} din 5</p>}

      {loading && <p>Se încarcă recenziile...</p>}
      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}

      {!loading && reviews.length === 0 && (
        <p>Nu există încă recenzii.</p>
      )}

      <ul className="review-list">
        {reviews.map((r) => (
          <li key={r.id}>
            <strong>{r.author}</strong>{' '}
            <span
              className="stars"
              role="img"
              aria-label={`${r.rating} din 5 stele`}
            >
              {'★'.repeat(r.rating)}
              {'☆'.repeat(5 - r.rating)}
            </span>
            <small> {r.createdAt}</small>
            {r.comment && <p>{r.comment}</p>}
            <button type="button" onClick={() => handleDelete(r.id)}>
              Șterge
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} noValidate>
        <h3>Adăugați o recenzie</h3>

        <div className="form-field">
          <label htmlFor="review-author">Numele vostru</label>
          <input
            id="review-author"
            name="author"
            value={form.author}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.author)}
          />
          {fieldErrors.author && (
            <span className="form-error">{fieldErrors.author}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="review-rating">Nota</label>
          <select
            id="review-rating"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.rating)}
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          {fieldErrors.rating && (
            <span className="form-error">{fieldErrors.rating}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="review-comment">Comentariu (opțional)</label>
          <textarea
            id="review-comment"
            name="comment"
            value={form.comment}
            onChange={handleChange}
            rows={3}
            aria-invalid={Boolean(fieldErrors.comment)}
          />
          {fieldErrors.comment && (
            <span className="form-error">{fieldErrors.comment}</span>
          )}
        </div>

        <button type="submit" disabled={saving}>
          {saving ? 'Se trimite...' : 'Trimite recenzia'}
        </button>
      </form>
    </section>
  );
}