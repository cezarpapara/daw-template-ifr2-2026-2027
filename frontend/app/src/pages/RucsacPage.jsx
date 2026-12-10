import { useState } from 'react';
import { rucsac } from '../algoritmi/rucsac';

const OBIECTE_INITIALE = [
  { id: 1, nume: 'Laptop', greutate: 3, valoare: 2000 },
  { id: 2, nume: 'Carte', greutate: 1, valoare: 50 },
  { id: 3, nume: 'Aparat foto', greutate: 2, valoare: 1500 },
  { id: 4, nume: 'Casti', greutate: 1, valoare: 300 },
];

const FORMULAR_GOL = { nume: '', greutate: '', valoare: '' };

export default function RucsacPage() {
  const [obiecte, setObiecte] = useState(OBIECTE_INITIALE);
  const [urmatorulId, setUrmatorulId] = useState(5);
  const [form, setForm] = useState(FORMULAR_GOL);
  const [capacitate, setCapacitate] = useState('5');
  const [rezultat, setRezultat] = useState(null);
  const [eroare, setEroare] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleAdauga(event) {
    event.preventDefault();
    const g = parseInt(form.greutate);
    const v = parseInt(form.valoare);
    if (form.nume === '' || isNaN(g) || isNaN(v) || g <= 0 || v <= 0) {
      setEroare('Completati numele, greutatea si valoarea (numere mai mari ca 0).');
      return;
    }
    setEroare('');
    const nou = { id: urmatorulId, nume: form.nume, greutate: g, valoare: v };
    setObiecte([...obiecte, nou]);
    setUrmatorulId(urmatorulId + 1);
    setForm(FORMULAR_GOL);
    setRezultat(null);
  }

  function handleSterge(id) {
    setObiecte(obiecte.filter((o) => o.id !== id));
    setRezultat(null);
  }

  function handleCalculeaza() {
    const c = parseInt(capacitate);
    if (isNaN(c) || c < 0) {
      setEroare('Capacitatea trebuie sa fie un numar pozitiv.');
      return;
    }
    setEroare('');
    setRezultat(rucsac(obiecte, c));
  }

  // numele obiectelor alese, separate prin virgula
  let alese = 'niciunul';
  if (rezultat && rezultat.alese.length > 0) {
    alese = rezultat.alese.map((o) => o.nume).join(', ');
  }

  return (
    <>
      <h1>Problema rucsacului</h1>
      <p className="subtitle">Alegem obiectele cu valoarea cea mai mare, fara sa depasim capacitatea rucsacului.</p>

      <section className="card">
        <h2>Obiecte</h2>
        <table>
          <thead>
            <tr>
              <th>Nume</th>
              <th>Greutate</th>
              <th>Valoare</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {obiecte.map((o) => (
              <tr key={o.id}>
                <td>{o.nume}</td>
                <td>{o.greutate}</td>
                <td>{o.valoare}</td>
                <td>
                  <button className="button-danger" onClick={() => handleSterge(o.id)}>Sterge</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <form onSubmit={handleAdauga} className="form form-grid">
          <input name="nume" value={form.nume} onChange={handleChange} placeholder="Nume" />
          <input name="greutate" value={form.greutate} onChange={handleChange} placeholder="Greutate" />
          <input name="valoare" value={form.valoare} onChange={handleChange} placeholder="Valoare" />
          <button type="submit">Adauga obiect</button>
        </form>
      </section>

      <section className="card">
        <label htmlFor="capacitate">Capacitatea rucsacului</label>{' '}
        <input id="capacitate" value={capacitate} onChange={(e) => setCapacitate(e.target.value)} />{' '}
        <button type="button" onClick={handleCalculeaza}>Calculeaza</button>
        {eroare && <p className="form-error">{eroare}</p>}
      </section>

      {rezultat && (
        <section className="card">
          <h2>Rezultat</h2>
          <p><strong>Valoarea maxima:</strong> {rezultat.valoareMaxima}</p>
          <p><strong>Obiecte alese:</strong> {alese}</p>
          <p><strong>Comparatii:</strong> {rezultat.comparatii}</p>
        </section>
      )}
    </>
  );
}
