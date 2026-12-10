import { useEffect, useState } from 'react';
import '../WorkoutsPage.css';
const API_URL = 'http://localhost:8080/api/workouts';

const emptyForm = {
  title: '',
  category: 'Push',
  durationMinutes: '60',
  workoutDate: new Date().toISOString().slice(0, 10),
  notes: '',
};

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  async function loadWorkouts() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: 'error', text: data.error || 'Nu s-au putut încărca datele.' });
      } else {
        setWorkouts(Array.isArray(data) ? data : []);
      }
    } catch {
      setMessage({ type: 'error', text: 'Eroare de conexiune la server.' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWorkouts();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function startEdit(item) {
    setEditingId(item.id);
    setForm({
      title: item.title ?? '',
      category: item.category ?? 'Push',
      durationMinutes: String(item.durationMinutes ?? ''),
      workoutDate: (item.workoutDate ?? '').slice(0, 10),
      notes: item.notes ?? '',
    });
    setMessage(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);

    const payload = {
      title: form.title,
      category: form.category,
      durationMinutes: Number(form.durationMinutes),
      workoutDate: form.workoutDate,
      notes: form.notes,
    };

    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage({ type: 'error', text: data.error || 'Eroare la salvarea antrenamentului.' });
        return;
      }

      setMessage({
        type: 'success',
        text: editingId
          ? 'Antrenamentul a fost actualizat cu succes.'
          : 'Antrenamentul a fost adăugat cu succes.',
      });
      setEditingId(null);
      setForm(emptyForm);
      await loadWorkouts();
    } catch {
      setMessage({ type: 'error', text: 'Nu s-a putut comunica cu API-ul.' });
    }
  }

  async function handleDelete(id) {
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setMessage({ type: 'error', text: data.error || 'Eroare la ștergere.' });
        return;
      }

      setMessage({ type: 'success', text: 'Antrenamentul a fost șters.' });
      if (editingId === id) {
        cancelEdit();
      }
      await loadWorkouts();
    } catch {
      setMessage({ type: 'error', text: 'Nu s-a putut comunica cu API-ul.' });
    }
  }

  return (
    <div className="workouts-page">
      <div className="workouts-header">
        <h1>Evidență Antrenamente</h1>
        <p>Gestionează sesiunile de antrenament, durata și observațiile.</p>
      </div>

      {message && (
        <div
          className={`workouts-alert ${
            message.type === 'success' ? 'workouts-alert--success' : 'workouts-alert--error'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="workouts-grid">
        <section className="workouts-card">
          <h2>{editingId ? 'Editează antrenamentul' : 'Adaugă antrenament nou'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Titlu *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Ex. Push Day"
                value={form.title}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Categorie</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Push">Push</option>
                <option value="Pull">Pull</option>
                <option value="Legs">Legs</option>
                <option value="Cardio">Cardio</option>
                <option value="Full Body">Full Body</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="durationMinutes">Durată (minute) *</label>
              <input
                id="durationMinutes"
                name="durationMinutes"
                type="number"
                value={form.durationMinutes}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="workoutDate">Data *</label>
              <input
                id="workoutDate"
                name="workoutDate"
                type="date"
                value={form.workoutDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="notes">Observații</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                placeholder="Ex: accent pe umeri și triceps"
                value={form.notes}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Salvează' : 'Adaugă'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
                  Anulează
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="workouts-card">
          <h2>Lista antrenamentelor</h2>
          {loading ? (
            <p className="empty-state">Se încarcă...</p>
          ) : workouts.length === 0 ? (
            <p className="empty-state">Nu există antrenamente salvate încă</p>
          ) : (
            <div className="table-wrapper">
              <table className="workouts-table">
                <thead>
                  <tr>
                    <th>Titlu</th>
                    <th>Categorie</th>
                    <th>Durată</th>
                    <th>Data</th>
                    <th>Observații</th>
                    <th>Acțiuni</th>
                  </tr>
                </thead>
                <tbody>
                  {workouts.map((item) => (
                    <tr key={item.id}>
                      <td><strong>{item.title}</strong></td>
                      <td>
                        <span className="badge-category">{item.category}</span>
                      </td>
                      <td>{item.durationMinutes} min</td>
                      <td>{(item.workoutDate ?? '').slice(0, 10)}</td>
                      <td>{item.notes || '-'}</td>
                      <td>
                        <div className="actions-cell">
                          <button
                            type="button"
                            className="btn btn-edit"
                            onClick={() => startEdit(item)}
                          >
                            Editează
                          </button>
                          <button
                            type="button"
                            className="btn btn-delete"
                            onClick={() => handleDelete(item.id)}
                          >
                            Șterge
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}