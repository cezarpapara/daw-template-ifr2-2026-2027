import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api.js'

const emptyForm = { make: '', model: '', year: '', plate: '', vin: '' }

// Pagina Vehicule: lista, adaugare, modificare si stergere
function VehiclesPage() {
  const [vehicles, setVehicles] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)

  function load() {
    api.getVehicles()
      .then(setVehicles)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function reset() {
    setForm(emptyForm)
    setEditingId(null)
    setFieldErrors({})
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setFieldErrors({})
    const body = { ...form, year: form.year === '' ? null : Number(form.year) }
    try {
      if (editingId) {
        await api.updateVehicle(editingId, body)
        setSuccess('Vehiculul a fost modificat.')
      } else {
        await api.createVehicle(body)
        setSuccess('Vehiculul a fost adăugat.')
      }
      reset()
      load()
    } catch (err) {
      setError(err.message)
      setFieldErrors(err.fields || {})
    }
  }

  function startEdit(v) {
    setEditingId(v.id)
    setForm({ make: v.make, model: v.model, year: String(v.year), plate: v.plate, vin: v.vin ?? '' })
    setError('')
    setSuccess('')
  }

  async function handleDelete(v) {
    if (!window.confirm(`Ștergeți ${v.make} ${v.model} (${v.plate}) și toate intervențiile lui?`)) return
    setError('')
    setSuccess('')
    try {
      await api.deleteVehicle(v.id)
      if (editingId === v.id) reset()
      setSuccess('Vehiculul a fost șters.')
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const field = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={form[name]} onChange={handleChange} {...props} />
      {fieldErrors[name] && <span className="form-error">{fieldErrors[name]}</span>}
    </label>
  )

  return (
    <>
      <h1>Vehicule</h1>

      {error && <div className="status status-error">{error}</div>}
      {success && <p className="form-success">{success}</p>}

      <section className="card">
        <h2>{editingId ? 'Modifică vehiculul' : 'Adaugă un vehicul'}</h2>
        <form onSubmit={handleSubmit} className="form form-grid" noValidate>
          {field('make', 'Marcă', { placeholder: 'ex: BMW' })}
          {field('model', 'Model', { placeholder: 'ex: 320d' })}
          {field('year', 'An fabricație', { type: 'number', min: 1950, max: 2100 })}
          {field('plate', 'Nr. înmatriculare', { placeholder: 'ex: BC 12 ABC' })}
          {field('vin', 'Serie șasiu (VIN, opțional)', { maxLength: 17 })}
          <div className="actions wide">
            <button type="submit">{editingId ? 'Salvează' : 'Adaugă'}</button>
            {editingId && (
              <button type="button" className="button-secondary" onClick={reset}>Renunță</button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Lista vehiculelor</h2>
        {loading && <p>Se încarcă...</p>}
        {!loading && vehicles.length === 0 && <p>Nu există încă niciun vehicul.</p>}
        {vehicles.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Vehicul</th><th>Nr.</th><th>An</th><th>Intervenții</th><th>Total (lei)</th><th></th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id}>
                  <td><Link to={`/vehicule/${v.id}`}>{v.make} {v.model}</Link></td>
                  <td>{v.plate}</td>
                  <td>{v.year}</td>
                  <td>{v.serviceCount}</td>
                  <td>{v.totalCost}</td>
                  <td className="actions">
                    <button type="button" className="button-secondary" onClick={() => startEdit(v)}>Modifică</button>
                    <button type="button" className="button-danger" onClick={() => handleDelete(v)}>Șterge</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  )
}

export default VehiclesPage
