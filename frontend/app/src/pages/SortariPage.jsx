import { useState } from 'react';
import { numeSortari, sorteaza } from '../algoritmi/sortari';
import { citesteNumere, vectorAleator } from '../algoritmi/citire';

export default function SortariPage() {
  const [text, setText] = useState('29, 10, 14, 37, 13, 5, 88, 2, 14');
  const [algoritm, setAlgoritm] = useState('selection');
  const [rezultat, setRezultat] = useState(null);
  const [numeAles, setNumeAles] = useState('');
  const [comparatie, setComparatie] = useState([]);
  const [eroare, setEroare] = useState('');

  function handleSorteaza(event) {
    event.preventDefault();
    const v = citesteNumere(text);
    if (v.length === 0) {
      setEroare('Scrieti cel putin un numar.');
      return;
    }
    setEroare('');

    // cautam numele algoritmului ales ca sa il afisam
    for (let i = 0; i < numeSortari.length; i++) {
      if (numeSortari[i].id === algoritm) {
        setNumeAles(numeSortari[i].nume);
      }
    }
    setRezultat(sorteaza(algoritm, v));
  }

  // ruleaza toate sortarile pe acelasi vector
  function handleCompara() {
    const v = citesteNumere(text);
    if (v.length === 0) {
      setEroare('Scrieti cel putin un numar.');
      return;
    }
    setEroare('');

    const lista = [];
    for (let i = 0; i < numeSortari.length; i++) {
      const r = sorteaza(numeSortari[i].id, v);
      lista.push({
        id: numeSortari[i].id,
        nume: numeSortari[i].nume,
        comparatii: r.comparatii,
        interschimbari: r.interschimbari,
      });
    }
    setComparatie(lista);
  }

  function handleGenereaza() {
    setText(vectorAleator(20).join(', '));
    setRezultat(null);
    setComparatie([]);
  }

  return (
    <>
      <h1>Sortari</h1>

      <section className="card">
        <form onSubmit={handleSorteaza} className="form">
          <label htmlFor="vector">Vectorul (numere separate prin virgula)</label>
          <input id="vector" value={text} onChange={(e) => setText(e.target.value)} />

          <label htmlFor="algoritm">Algoritmul</label>
          <select id="algoritm" value={algoritm} onChange={(e) => setAlgoritm(e.target.value)}>
            {numeSortari.map((s) => (
              <option key={s.id} value={s.id}>{s.nume}</option>
            ))}
          </select>

          <div>
            <button type="submit">Sorteaza</button>{' '}
            <button type="button" onClick={handleCompara}>Compara toate</button>{' '}
            <button type="button" onClick={handleGenereaza}>Genereaza 20 de numere</button>
          </div>
        </form>
        {eroare && <p className="form-error">{eroare}</p>}
      </section>

      {rezultat && (
        <section className="card">
          <h2>{numeAles}</h2>
          <p><strong>Vectorul sortat:</strong> {rezultat.rezultat.join(', ')}</p>
          <p><strong>Comparatii:</strong> {rezultat.comparatii}</p>
          <p><strong>Interschimbari / mutari:</strong> {rezultat.interschimbari}</p>
        </section>
      )}

      {comparatie.length > 0 && (
        <section className="card">
          <h2>Comparatia metodelor</h2>
          <table>
            <thead>
              <tr>
                <th>Algoritm</th>
                <th>Comparatii</th>
                <th>Interschimbari / mutari</th>
                <th>Total operatii</th>
              </tr>
            </thead>
            <tbody>
              {comparatie.map((c) => (
                <tr key={c.id}>
                  <td>{c.nume}</td>
                  <td>{c.comparatii}</td>
                  <td>{c.interschimbari}</td>
                  <td>{c.comparatii + c.interschimbari}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}
