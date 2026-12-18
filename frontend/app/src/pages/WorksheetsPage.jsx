import { useEffect, useState } from 'react';
import { getWorksheets, createWorksheet } from '../api';
import WorksheetForm from '../components/WorksheetForm.jsx';
export default function WorksheetsPage() {
  const [worksheets, setWorksheets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
const [success, setSuccess] = useState('');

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
  return (
    <section className="worksheets">
      <h1>MateFișe</h1>
      <p>Bibliotecă de fișe de matematică pentru clasele V–VIII.</p>
{!showForm && (
  <button onClick={() => setShowForm(true)}>
    + Adaugă fișă
  </button>
)}

{showForm && (
  <WorksheetForm
    onSubmit={handleCreate}
    onCancel={() => setShowForm(false)}
  />
)}

{success && <p className="success">{success}</p>}
      {loading && <p>Se încarcă fișele...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && worksheets.length === 0 && (
        <p>Nu există fișe disponibile.</p>
      )}

      {worksheets.map((worksheet) => (
        <article key={worksheet.id}>
          <h2>{worksheet.title}</h2>
          <p>Clasa: {worksheet.grade}</p>
          <p>Capitol: {worksheet.chapter}</p>
          <p>{worksheet.description}</p>
        </article>
      ))}
    </section>
  );
}