import { useEffect, useState } from 'react';
import {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from '../api';

const STATUSES = ['Nouă', 'Confirmată', 'Finalizată', 'Anulată'];

const EMPTY_FORM = {
  clientName: '',
  phone: '',
  service: '',
  appointmentDate: '',
  status: 'Nouă',
  notes: '',
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getAppointments(statusFilter)
      .then(setAppointments)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  function showSuccess(msg) {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 3500);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      clientName: item.clientName || '',
      phone: item.phone || '',
      service: item.service || '',
      appointmentDate: item.appointmentDate || '',
      status: item.status || 'Nouă',
      notes: item.notes || '',
    });
    setError('');
    setFieldErrors({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setFieldErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setFieldErrors({});
    setSuccess('');

    try {
      if (editingId) {
        const updated = await updateAppointment(editingId, form);
        setAppointments((list) =>
          list
            .map((item) => (item.id === editingId ? updated : item))
            .filter((item) => !statusFilter || item.status === statusFilter)
        );
        setEditingId(null);
        setForm(EMPTY_FORM);
        showSuccess('Programarea a fost actualizată!');
      } else {
        const created = await createAppointment(form);
        if (!statusFilter || created.status === statusFilter) {
          setAppointments((list) =>
            [...list, created].sort((a, b) =>
              (a.appointmentDate || '').localeCompare(b.appointmentDate || '')
            )
          );
        }
        setForm(EMPTY_FORM);
        showSuccess('Programarea a fost adăugată!');
      }
    } catch (err) {
      setError(err.message);
      setFieldErrors(err.fields || {});
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Sigur ștergeți această programare?')) return;
    setError('');

    try {
      await deleteAppointment(id);
      setAppointments((list) => list.filter((item) => item.id !== id));
      if (editingId === id) cancelEdit();
      showSuccess('Programarea a fost ștearsă!');
    } catch (err) {
      setError(err.message);
    }
  }

  const filtered = appointments.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.clientName.toLowerCase().includes(q) ||
      item.service.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q)
    );
  });

  return (
    <section className="appointments-page">
      <title>Programări — Proiect DAW</title>

      <h1>Gestionare programări</h1>
      <p className="muted">
        Adaugă, filtrează, modifică sau șterge programările clienților.
      </p>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}

      <form onSubmit={handleSubmit} className="card appointment-form" noValidate>
        <h2>{editingId ? `Editează programarea #${editingId}` : 'Programare nouă'}</h2>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="appt-client">Nume client</label>
            <input
              id="appt-client"
              name="clientName"
              value={form.clientName}
              onChange={handleChange}
              placeholder="Ex: Andrei Ionescu"
              aria-invalid={Boolean(fieldErrors.clientName)}
            />
            {fieldErrors.clientName && (
              <span className="form-error">{fieldErrors.clientName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="appt-phone">Telefon</label>
            <input
              id="appt-phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Ex: 0740123456"
              aria-invalid={Boolean(fieldErrors.phone)}
            />
            {fieldErrors.phone && (
              <span className="form-error">{fieldErrors.phone}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="appt-service">Serviciu</label>
            <input
              id="appt-service"
              name="service"
              value={form.service}
              onChange={handleChange}
              placeholder="Ex: Tuns + Aranjat barbă"
              aria-invalid={Boolean(fieldErrors.service)}
            />
            {fieldErrors.service && (
              <span className="form-error">{fieldErrors.service}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="appt-date">Data și ora</label>
            <input
              id="appt-date"
              type="datetime-local"
              name="appointmentDate"
              value={form.appointmentDate}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.appointmentDate)}
            />
            {fieldErrors.appointmentDate && (
              <span className="form-error">{fieldErrors.appointmentDate}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="appt-status">Status</label>
            <select
              id="appt-status"
              name="status"
              value={form.status}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.status)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {fieldErrors.status && (
              <span className="form-error">{fieldErrors.status}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="appt-notes">Observații (opțional)</label>
            <input
              id="appt-notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Ex: Preferințe sau detalii"
              aria-invalid={Boolean(fieldErrors.notes)}
            />
            {fieldErrors.notes && (
              <span className="form-error">{fieldErrors.notes}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={saving}>
            {saving
              ? 'Se salvează...'
              : editingId
              ? 'Salvează modificările'
              : 'Adaugă programarea'}
          </button>
          {editingId && (
            <button type="button" className="btn-secondary" onClick={cancelEdit}>
              Renunță
            </button>
          )}
        </div>
      </form>

      <div className="card appointment-filters">
        <div className="form-field">
          <label htmlFor="filter-search">Caută (client, telefon, serviciu)</label>
          <input
            id="filter-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Caută..."
          />
        </div>

        <div className="form-field">
          <label htmlFor="filter-status">Filtrează după status</label>
          <select
            id="filter-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Toate statusurile</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <h2>Lista programărilor ({filtered.length})</h2>

      {loading && <p>Se încarcă programările...</p>}
      {!loading && filtered.length === 0 && (
        <p>Nu există programări care să corespundă criteriilor.</p>
      )}

      <ul className="appointment-list">
        {filtered.map((item) => (
          <li key={item.id} className="card appointment-item">
            <div className="appointment-header">
              <div>
                <strong>{item.clientName}</strong> — {item.service}
              </div>
              <span className="status-badge">{item.status}</span>
            </div>

            <p className="muted">
              Data: <strong>{item.appointmentDate?.replace('T', ' ')}</strong> | Telefon:{' '}
              <strong>{item.phone}</strong>
            </p>

            {item.notes && <p>{item.notes}</p>}

            <div className="form-actions">
              <button type="button" onClick={() => startEdit(item)}>
                Editează
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => handleDelete(item.id)}
              >
                Șterge
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}