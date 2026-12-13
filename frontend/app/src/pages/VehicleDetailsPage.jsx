import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { api } from '../api.js'

const today = () => new Date().toISOString().slice(0, 10)
const emptyForm = () => ({ date: today(), mileage: '', type: '', cost: '', workshop: '', description: '' })

// Pagina unui vehicul: istoricul intervențiilor de service (CRUD complet)
function VehicleDetailsPage() {
  const { id } = useParams()
  const [vehicle, setVehicle] = useState(null)
  const [services, setServices] = useState([])
  const [form, setForm] = useState(emptyForm())
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [success, setSuccess] = useState('')

  function load() {
    Promise.all([api.getVehicle(id), api.getServices(id)])
      .then(([v, s]) => { setVehicle(v); setServices(s) })
      .catch((err) => setError(err.message))
  }
  useEffect(load, [id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function reset() {
    setForm(emptyForm())
    setEditingId(null)
    setFieldErrors({})
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setFieldErrors({})
    const body = {
      ...form,
      vehicleId: Number(id),
      mileage: form.mileage === '' ? null : Number(form.mileage),
    }
    try {
      if (editingId) {
        await api.updateService(editingId, body)
        setSuccess('Intervenția a fost modificată.')
      } else {
        await api.createService(body)
        setSuccess('Intervenția a fost salvată.')
      }
      reset()
      load()
    } catch (err) {
      setError(err.message)
      setFieldErrors(err.fields || {})
    }
  }

  function startEdit(s) {
    setEditingId(s.id)
    setForm({
      date: s.date, mileage: String(s.mileage), type: s.type, cost: s.cost,
      workshop: s.workshop ?? '', description: s.description ?? '',
    })
    setError('')
    setSuccess('')
  }

  async function handleDelete(s) {
    if (!window.confirm(`Ștergeți intervenția „${s.type}” din ${s.date}?`)) return
    setError('')
    setSuccess('')
    try {
      await api.deleteService(s.id)
      if (editingId === s.id) reset()
      setSuccess('Intervenția a fost ștearsă.')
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

  if (!vehicle) {
    return error
      ? <div className="status status-error">{error}</div>
      : <p>Se încarcă...</p>
  }

  return (
    <>
      <p><Link to="/vehicule">← Înapoi la vehicule</Link></p>
      <h1>{vehicle.make} {vehicle.model} ({vehicle.year})</h1>
      <p>
        Nr. înmatriculare: <strong>{vehicle.plate}</strong>
        {vehicle.vin && <> · VIN: {vehicle.vin}</>}
      </p>

      {error && <div className="status status-error">{error}</div>}
      {success && <p className="form-success">{success}</p>}

      <section className="card">
        <h2>{editingId ? 'Modifică intervenția' : 'Adaugă o intervenție'}</h2>
        <form onSubmit={handleSubmit} className="form form-grid" noValidate>
          {field('date', 'Data', { type: 'date', max: today() })}
          {field('mileage', 'Kilometraj', { type: 'number', min: 0 })}
          {field('type', 'Tip intervenție', { placeholder: 'ex: Revizie, Frâne, Anvelope' })}
          {field('cost', 'Cost (lei)', { type: 'number', step: '0.01', min: 0 })}
          {field('workshop', 'Atelier (opțional)')}
          {field('description', 'Descriere (opțional)')}
          <div className="actions wide">
            <button type="submit">{editingId ? 'Salvează' : 'Adaugă'}</button>
            {editingId && (
              <button type="button" className="button-secondary" onClick={reset}>Renunță</button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Istoric service ({services.length})</h2>
        {services.length === 0 && <p>Nu există încă nicio intervenție.</p>}
        {services.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Data</th><th>Km</th><th>Tip</th><th>Atelier</th><th>Cost (lei)</th><th></th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id} title={s.description ?? ''}>
                  <td>{s.date}</td>
                  <td>{s.mileage}</td>
                  <td>{s.type}</td>
                  <td>{s.workshop ?? '—'}</td>
                  <td>{s.cost}</td>
                  <td className="actions">
                    <button type="button" className="button-secondary" onClick={() => startEdit(s)}>Modifică</button>
                    <button type="button" className="button-danger" onClick={() => handleDelete(s)}>Șterge</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="total">Total cheltuit: {vehicle.totalCost} lei</p>
      </section>
    </>
  )
}

export default VehicleDetailsPage
