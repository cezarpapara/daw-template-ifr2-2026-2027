import { useEffect, useState } from 'react'
import { getReviews, createReview, deleteReview } from '../api'

const EMPTY_FORM = { author: '', rating: '5', comment: '' }

// Recenziile unui produs: lista, formularul de adaugare si stergerea.
// Primeste id-ul produsului prin props.
export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({}) // erorile trimise de server, pe campuri
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [thanks, setThanks] = useState(false) // exercitiul 2

  // Se executa la afisare si ori de cate ori se schimba productId.
  useEffect(() => {
    setLoading(true)
    setError('')
    getReviews(productId)
      .then(setReviews)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [productId])

  // Exercitiul 1: nota medie, cu o zecimala (atentie la lista goala)
  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setFieldErrors({})
    try {
      const created = await createReview({
        author: form.author,
        rating: Number(form.rating),
        comment: form.comment,
        productId: Number(productId),
      })
      setReviews((list) => [created, ...list]) // recenzia noua apare prima
      setForm(EMPTY_FORM)
      // Exercitiul 2: mesaj de multumire, 3 secunde
      setThanks(true)
      setTimeout(() => setThanks(false), 3000)
    } catch (err) {
      setError(err.message)
      setFieldErrors(err.fields || {})
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Sigur ștergeți această recenzie?')) return
    try {
      await deleteReview(id)
      setReviews((list) => list.filter((r) => r.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="reviews">
      <h2>Recenzii ({reviews.length})</h2>
      {average && <p>Nota medie: {average} din 5</p>}
      {loading && <p>Se încarcă recenziile...</p>}
      {/* mesajul general apare doar cand nu avem erori pe campuri */}
      {error && Object.keys(fieldErrors).length === 0 && <p className="error">{error}</p>}
      {thanks && <p className="form-success">Mulțumim pentru recenzie!</p>}
      {!loading && reviews.length === 0 && <p>Nu există încă recenzii.</p>}

      <ul className="review-list">
        {reviews.map((r) => (
          <li key={r.id}>
            <strong>{r.author}</strong>{' '}
            <span className="stars" role="img"
              aria-label={`${r.rating} din 5 stele`}>
              {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
            </span>
            <small> · {r.createdAt}</small>
            {r.comment && <p>{r.comment}</p>}
            <button type="button" className="button-danger" onClick={() => handleDelete(r.id)}>Șterge</button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} noValidate>
        <h3>Adăugați o recenzie</h3>
        <label>
          Numele vostru
          <input name="author" value={form.author} onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.author)} />
          {fieldErrors.author && <span className="error">{fieldErrors.author}</span>}
        </label>
        <label>
          Nota
          <select name="rating" value={form.rating} onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.rating)}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
          {fieldErrors.rating && <span className="error">{fieldErrors.rating}</span>}
        </label>
        <label>
          Comentariu (opțional)
          <textarea name="comment" value={form.comment} onChange={handleChange}
            rows={3} aria-invalid={Boolean(fieldErrors.comment)} />
          {fieldErrors.comment && <span className="error">{fieldErrors.comment}</span>}
        </label>
        <button type="submit" disabled={saving}>
          {saving ? 'Se trimite...' : 'Trimite recenzia'}
        </button>
      </form>
    </section>
  )
}
