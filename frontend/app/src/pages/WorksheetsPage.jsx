import { useEffect, useState } from 'react';
import {
  getWorksheets,
  createWorksheet,
  deleteWorksheet,
  updateWorksheet
} from '../api';
import WorksheetForm from '../components/WorksheetForm.jsx';
import './WorksheetsPage.css';
export default function WorksheetsPage() {
  const [worksheets, setWorksheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
const [success, setSuccess] = useState('');
const [editingWorksheet, setEditingWorksheet] = useState(null);
const [gradeFilter, setGradeFilter] = useState('all');

  useEffect(() => {
    getWorksheets()
      .then(setWorksheets)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
async function handleCreate(data) {
  setError('');
  setSuccess('');

  try {
    await createWorksheet(data);
    setWorksheets(await getWorksheets());
    setShowForm(false);
    setSuccess('Fișa a fost adăugată cu succes!');
  } catch (err) {
    setError(err.message);
  }
}
const filteredWorksheets = worksheets.filter(
  (worksheet) =>
    gradeFilter === 'all' ||
    worksheet.grade === Number(gradeFilter)
);
async function handleDelete(id) {
  if (!window.confirm('Sigur dorești să ștergi această fișă?')) {
  
    return;
  }

  setError('');
  setSuccess('');

  try {
    await deleteWorksheet(id);
    setWorksheets(await getWorksheets());
    setSuccess('Fișa a fost ștearsă cu succes!');
  } catch (err) {
    setError(err.message);
  }
}
async function handleUpdate(data) {
  setError('');
  setSuccess('');

  try {
    await updateWorksheet(editingWorksheet.id, data);
    setWorksheets(await getWorksheets());
    setEditingWorksheet(null);
    setShowForm(false);
    setSuccess('Fișa a fost modificată cu succes!');
  } catch (err) {
    setError(err.message);
  }
}
  return (
    <section className="worksheets">
      <title>MateFișe – Biblioteca de matematică</title>
      <h1>MateFișe</h1>
      <p>Bibliotecă de fișe de matematică pentru clasele V–VIII.</p>
      <label>
  Filtrează după clasă:
  <select
    value={gradeFilter}
    onChange={(e) => setGradeFilter(e.target.value)}
  >
    <option value="all">Toate clasele</option>
    <option value="5">Clasa a V-a</option>
    <option value="6">Clasa a VI-a</option>
    <option value="7">Clasa a VII-a</option>
    <option value="8">Clasa a VIII-a</option>
  </select>
</label>
{!showForm && (
  <button onClick={() => setShowForm(true)}>
    + Adaugă fișă
  </button>
)}

{showForm && (
  <WorksheetForm
    key={editingWorksheet?.id ?? 'new'}
    worksheet={editingWorksheet}
    onSubmit={editingWorksheet ? handleUpdate : handleCreate}
    onCancel={() => {
      setShowForm(false);
      setEditingWorksheet(null);
    }}
  />
)}

{success && <p className="success">{success}</p>}
      {loading && <p>Se încarcă fișele...</p>}
      {error && <p className="error">{error}</p>}

{!loading && !error && filteredWorksheets.length === 0 && (
          <p>Nu există fișe disponibile.</p>
      )}

{filteredWorksheets.map((worksheet) => (
          <article key={worksheet.id}
  data-grade={worksheet.grade}
>
          <h2>{worksheet.title}</h2>
          <p>Clasa: {worksheet.grade}</p>
          <p>Capitol: {worksheet.chapter}</p>
          <p>{worksheet.description}</p>
          {worksheet.pdfUrl && (
  <p>
    <a
      href={worksheet.pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Deschide fișa PDF
    </a>
  </p>
)}
<button
  type="button"
  onClick={() => {
    setEditingWorksheet(worksheet);
    setShowForm(true);
    setError('');
    setSuccess('');
  }}
>
  Modifică
</button>
          <button
  type="button"
  onClick={() => handleDelete(worksheet.id)}
>
  Șterge
</button>
        </article>
      ))}
    </section>
  );
}