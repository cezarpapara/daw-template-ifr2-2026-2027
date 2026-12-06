import { useEffect, useState } from 'react'
import { api } from '../api'

const initialForm = {
  title: '',
  author: '',
  publicationYear: '',
  status: 'De citit',
}

export default function BooksPage() {
  const [books, setBooks] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadBooks() {
    try {
      setLoading(true)
      setError('')
      const data = await api.getBooks()
      setBooks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target

    setForm({
      ...form,
      [name]: value,
    })
  }

  function resetForm() {
    setForm(initialForm)
    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    const bookData = {
      title: form.title,
      author: form.author,
      publicationYear: Number(form.publicationYear),
      status: form.status,
    }

    try {
      if (editingId) {
        await api.updateBook(editingId, bookData)
        setMessage('Cartea a fost modificată cu succes.')
      } else {
        await api.createBook(bookData)
        setMessage('Cartea a fost adăugată cu succes.')
      }

      resetForm()
      await loadBooks()
    } catch (err) {
      setError(err.message)
    }
  }

  function startEdit(book) {
    setEditingId(book.id)

    setForm({
      title: book.title,
      author: book.author,
      publicationYear: String(book.publicationYear),
      status: book.status,
    })

    setMessage('')
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(book) {
    const confirmed = window.confirm(
      `Sigur doriți să ștergeți cartea „${book.title}”?`
    )

    if (!confirmed) {
      return
    }

    try {
      setMessage('')
      setError('')
      await api.deleteBook(book.id)
      setMessage('Cartea a fost ștearsă cu succes.')

      if (editingId === book.id) {
        resetForm()
      }

      await loadBooks()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main style={styles.page}>
      <section style={styles.header}>
        <p style={styles.eyebrow}>PROIECT DAW</p>
        <h1 style={styles.title}>Biblioteca mea</h1>
        <p style={styles.subtitle}>
          Adaugă, modifică și organizează cărțile din biblioteca personală.
        </p>
      </section>

      <section style={styles.card}>
        <h2>{editingId ? 'Modifică volumul' : 'Adaugă un volum'}</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>
            Titlu
            <input
              style={styles.input}
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              maxLength="150"
              required
            />
          </label>

          <label style={styles.label}>
            Autor
            <input
              style={styles.input}
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              maxLength="120"
              required
            />
          </label>

          <label style={styles.label}>
            Anul publicării
            <input
              style={styles.input}
              type="number"
              name="publicationYear"
              value={form.publicationYear}
              onChange={handleChange}
              min="1000"
              max="2100"
              required
            />
          </label>

          <label style={styles.label}>
            Stare
            <select
              style={styles.input}
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="De citit">De citit</option>
              <option value="În curs">În curs</option>
              <option value="Citită">Citită</option>
            </select>
          </label>

          <div style={styles.actions}>
            <button type="submit" style={styles.primaryButton}>
              {editingId ? 'Salvează modificările' : 'Adaugă volumul'}
            </button>

            {editingId && (
              <button
                type="button"
                style={styles.secondaryButton}
                onClick={resetForm}
              >
                Anulează
              </button>
            )}
          </div>
        </form>

        {message && <p style={styles.success}>{message}</p>}
        {error && <p style={styles.error}>{error}</p>}
      </section>

      <section style={styles.listSection}>
        <div style={styles.listHeader}>
          <h2>Volumele mele</h2>
          <span style={styles.counter}>{books.length} cărți</span>
        </div>

        {loading && <p>Se încarcă...</p>}

        {!loading && books.length === 0 && (
          <p style={styles.empty}>Nu există încă volume în bibliotecă.</p>
        )}

        <div style={styles.grid}>
          {books.map((book) => (
            <article key={book.id} style={styles.bookCard}>
              <span style={styles.status}>{book.status}</span>
              <h3 style={styles.bookTitle}>{book.title}</h3>
              <p style={styles.author}>{book.author}</p>
              <p style={styles.year}>Publicată în {book.publicationYear}</p>

              <div style={styles.actions}>
                <button
                  type="button"
                  style={styles.editButton}
                  onClick={() => startEdit(book)}
                >
                  Modifică
                </button>

                <button
                  type="button"
                  style={styles.deleteButton}
                  onClick={() => handleDelete(book)}
                >
                  Șterge
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

const styles = {
  page: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 20px 70px',
    color: '#22223b',
  },
  header: {
    marginBottom: '30px',
  },
  eyebrow: {
    color: '#7c3aed',
    fontWeight: '700',
    letterSpacing: '2px',
  },
  title: {
    margin: '4px 0',
    fontSize: '42px',
  },
  subtitle: {
    color: '#5f5f72',
    fontSize: '17px',
  },
  card: {
    padding: '26px',
    borderRadius: '18px',
    background: '#ffffff',
    boxShadow: '0 8px 30px rgba(34, 34, 59, 0.10)',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '18px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
    fontWeight: '600',
  },
  input: {
    padding: '12px',
    border: '1px solid #cbcbd6',
    borderRadius: '9px',
    fontSize: '15px',
  },
  actions: {
    display: 'flex',
    alignItems: 'end',
    gap: '10px',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '12px 18px',
    border: 'none',
    borderRadius: '9px',
    background: '#7c3aed',
    color: '#ffffff',
    fontWeight: '700',
    cursor: 'pointer',
  },
  secondaryButton: {
    padding: '12px 18px',
    border: '1px solid #7c3aed',
    borderRadius: '9px',
    background: '#ffffff',
    color: '#7c3aed',
    cursor: 'pointer',
  },
  success: {
    marginTop: '18px',
    padding: '12px',
    borderRadius: '8px',
    background: '#dcfce7',
    color: '#166534',
  },
  error: {
    marginTop: '18px',
    padding: '12px',
    borderRadius: '8px',
    background: '#fee2e2',
    color: '#991b1b',
  },
  listSection: {
    marginTop: '34px',
  },
  listHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counter: {
    padding: '7px 12px',
    borderRadius: '20px',
    background: '#ede9fe',
    color: '#6d28d9',
    fontWeight: '700',
  },
  empty: {
    padding: '24px',
    borderRadius: '12px',
    background: '#ffffff',
    color: '#666',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '18px',
  },
  bookCard: {
    padding: '22px',
    borderRadius: '15px',
    background: '#ffffff',
    boxShadow: '0 5px 20px rgba(34, 34, 59, 0.08)',
  },
  status: {
    display: 'inline-block',
    padding: '5px 10px',
    borderRadius: '20px',
    background: '#ede9fe',
    color: '#6d28d9',
    fontSize: '13px',
    fontWeight: '700',
  },
  bookTitle: {
    marginBottom: '5px',
    fontSize: '22px',
  },
  author: {
    margin: '0',
    color: '#4b4b60',
  },
  year: {
    color: '#77778a',
  },
  editButton: {
    padding: '9px 13px',
    border: 'none',
    borderRadius: '8px',
    background: '#2563eb',
    color: '#ffffff',
    cursor: 'pointer',
  },
  deleteButton: {
    padding: '9px 13px',
    border: 'none',
    borderRadius: '8px',
    background: '#dc2626',
    color: '#ffffff',
    cursor: 'pointer',
  },
}
