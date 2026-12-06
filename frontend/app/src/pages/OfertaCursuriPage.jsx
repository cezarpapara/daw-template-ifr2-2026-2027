import { useEffect, useState } from 'react'
import { api } from '../api.js'

const emptyForm = { denumire: '', durata: '', pret: '', modalitateId: '' }

// Pagina Oferta Cursuri: afisare, cautare, adaugare, modificare si stergere
function OfertaCursuriPage() {
  const [cursuri, setCursuri] = useState([])
  const [modalitati, setModalitati] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const term = search.trim().toLowerCase()
  const visibleCursuri = cursuri.filter((curs) =>
    curs.denumire.toLowerCase().includes(term) ||
    curs.modalitateSustinere.nume.toLowerCase().includes(term)
  )

  function showSuccess(message) {
    setSuccess(message)
    setError(null)
    setTimeout(() => setSuccess(null), 4000)
  }

  async function loadCursuri() {
    setLoading(true)
    try {
      const data = await api.getCursuri()
      setCursuri(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCursuri()
    // Modalitatile (fizic, on-line, hibrid) pentru lista de selectie
    api.getModalitati()
      .then((data) => setModalitati(data))
      .catch((err) => setError(err.message))
  }, [])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  // Activeaza modul de editare pentru un curs selectat
  function handleEdit(curs) {
    setEditingId(curs.id)
    setForm({
      denumire: curs.denumire,
      durata: curs.durata,
      pret: curs.pret,
      modalitateId: String(curs.modalitateSustinere.id),
    })
    setError(null)
    setSuccess(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelEdit() {
    setEditingId(null)
    setForm(emptyForm)
    setError(null)
  }

  // POST /api/cursuri (adaugare) sau PUT /api/cursuri/{id} (modificare)
  async function handleSubmit(event) {
    event.preventDefault()
    const payload = {
      denumire: form.denumire,
      durata: Number(form.durata),
      pret: form.pret,
      modalitateId: Number(form.modalitateId),
    }

    try {
      if (editingId) {
        await api.updateCurs(editingId, payload)
        showSuccess('Cursul a fost modificat cu succes!')
      } else {
        await api.createCurs(payload)
        showSuccess('Cursul a fost adăugat cu succes!')
      }
      setEditingId(null)
      setForm(emptyForm)
      loadCursuri()
    } catch (err) {
      setError(err.message)
      setSuccess(null)
    }
  }

  // DELETE /api/cursuri/{id}
  async function handleDelete(id) {
    if (!window.confirm('Sigur dorești să ștergi acest curs?')) return

    try {
      await api.deleteCurs(id)
      if (editingId === id) {
        handleCancelEdit()
      }
      showSuccess('Cursul a fost șters cu succes!')
      loadCursuri()
    } catch (err) {
      setError(err.message)
      setSuccess(null)
    }
  }

  return (
    <>
      <h1>Ofertă Cursuri</h1>

      {error && <div className="status status-error">{error}</div>}
      {success && (
        <div
          className="status"
          style={{ backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #86efac' }}
        >
          {success}
        </div>
      )}

      <section className="card">
        <h2>{editingId ? 'Modifică cursul selectat' : 'Adaugă un curs nou'}</h2>
        <form onSubmit={handleSubmit} className="form form-grid">
          <input
            name="denumire"
            value={form.denumire}
            onChange={handleChange}
            placeholder="Denumire curs (ex: Dezvoltare Web)"
            required
          />
          <input
            name="durata"
            value={form.durata}
            onChange={handleChange}
            placeholder="Durată în ore (ex: 40)"
            type="number"
            min="1"
            required
          />
          <input
            name="pret"
            value={form.pret}
            onChange={handleChange}
            placeholder="Preț RON (ex: 1200.00)"
            type="number"
            step="0.01"
            min="0"
            required
          />
          <select name="modalitateId" value={form.modalitateId} onChange={handleChange} required>
            <option value="">Modalitate de susținere</option>
            {modalitati.map((mod) => (
              <option key={mod.id} value={mod.id}>{mod.nume}</option>
            ))}
          </select>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit">
              {editingId ? 'Salvează modificările' : 'Adaugă curs'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit}>
                Anulează
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Lista cursurilor disponibile</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
          <input
            type="search"
            placeholder="Caută după denumire sau modalitate…"
            aria-label="Caută cursuri"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button type="button" onClick={() => setSearch('')}>
              Șterge căutarea
            </button>
          )}
        </div>

        {loading ? (
          <p>Se încarcă oferta de cursuri...</p>
        ) : (
          <>
            <p>{visibleCursuri.length} din {cursuri.length} cursuri</p>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Denumire curs</th>
                    <th>Durată (ore)</th>
                    <th>Preț (RON)</th>
                    <th>Modalitate</th>
                    <th>Acțiuni</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleCursuri.map((curs) => (
                    <tr key={curs.id}>
                      <td><strong>{curs.denumire}</strong></td>
                      <td>{curs.durata} ore</td>
                      <td>{curs.pret}</td>
                      <td>{curs.modalitateSustinere.nume}</td>
                      <td style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => handleEdit(curs)}>
                          Modifică
                        </button>
                        <button
                          type="button"
                          className="button-danger"
                          onClick={() => handleDelete(curs.id)}
                        >
                          Șterge
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {visibleCursuri.length === 0 && (
              <p>Niciun curs nu corespunde căutării.</p>
            )}
          </>
        )}
      </section>
    </>
  )
}

export default OfertaCursuriPage