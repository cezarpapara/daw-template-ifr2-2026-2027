import { useState } from 'react';
import { cautareSecventiala, cautareBinara, primaAparitie } from '../algoritmi/cautari';
import { citesteNumere } from '../algoritmi/citire';

export default function CautariPage() {
  const [text, setText] = useState('4, 8, 15, 16, 23, 42, 8, 1, 8');
  const [valoare, setValoare] = useState('8');
  const [vectorSortat, setVectorSortat] = useState([]);
  const [rezultate, setRezultate] = useState([]);
  const [eroare, setEroare] = useState('');

  function handleCauta(event) {
    event.preventDefault();
    const v = citesteNumere(text);
    const x = parseInt(valoare);
    if (v.length === 0 || isNaN(x)) {
      setEroare('Scrieti vectorul si numarul cautat.');
      return;
    }
    setEroare('');

    // cautarea binara merge doar pe vector sortat, asa ca il sortam inainte
    v.sort((a, b) => a - b);
    setVectorSortat(v);

    const r1 = cautareSecventiala(v, x);
    const r2 = cautareBinara(v, x);
    const r3 = primaAparitie(v, x);

    setRezultate([
      { id: 1, nume: 'Cautare secventiala', pozitie: r1.pozitie, comparatii: r1.comparatii },
      { id: 2, nume: 'Cautare binara', pozitie: r2.pozitie, comparatii: r2.comparatii },
      { id: 3, nume: 'Prima aparitie (binara)', pozitie: r3.pozitie, comparatii: r3.comparatii },
    ]);
  }

  return (
    <>
      <h1>Cautari</h1>

      <section className="card">
        <form onSubmit={handleCauta} className="form">
          <label htmlFor="vector">Vectorul (numere separate prin virgula)</label>
          <input id="vector" value={text} onChange={(e) => setText(e.target.value)} />

          <label htmlFor="valoare">Numarul cautat</label>
          <input id="valoare" value={valoare} onChange={(e) => setValoare(e.target.value)} />

          <div>
            <button type="submit">Cauta</button>
          </div>
        </form>
        {eroare && <p className="form-error">{eroare}</p>}
      </section>

      {rezultate.length > 0 && (
        <section className="card">
          <p><strong>Vectorul sortat:</strong> {vectorSortat.join(', ')}</p>
          <p className="muted">Pozitiile incep de la 0.</p>
          <table>
            <thead>
              <tr>
                <th>Metoda</th>
                <th>Pozitia gasita</th>
                <th>Comparatii</th>
              </tr>
            </thead>
            <tbody>
              {rezultate.map((r) => (
                <tr key={r.id}>
                  <td>{r.nume}</td>
                  <td>{r.pozitie === -1 ? 'nu exista' : r.pozitie}</td>
                  <td>{r.comparatii}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}
