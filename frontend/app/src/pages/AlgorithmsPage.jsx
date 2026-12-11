import { useState, useEffect } from 'react';
import {
  ALL_SORT_ALGORITHMS,
  sequentialSearch,
  binarySearch,
  interpolationSearch,
  solveKnapsack,
} from '../utils/algorithms';

export default function AlgorithmsPage() {
  // Date reale din CineLog
  const [movies, setMovies] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(true);

  // Modul de lucru: 'cinelog' (filmele reale) sau 'custom' (vector numeric mare pentru teste de performanta)
  const [dataSource, setDataSource] = useState('cinelog');
  const [sortField, setSortField] = useState('releaseYear'); // 'releaseYear' | 'rating' | 'title'
  const [rawInput, setRawInput] = useState('42, 17, 8, 99, 23, 4, 56, 12, 71, 35, 8, 64');
  const [arraySize, setArraySize] = useState(50);
  const [arrayType, setArrayType] = useState('random');

  const [sortResults, setSortResults] = useState([]);
  const [sortedPreview, setSortedPreview] = useState([]);

  // Cautare
  const [searchValue, setSearchValue] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Maraton Filme (Problema Rucsacului 0/1 pe filmele din CineLog)
  const [maxMinutes, setMaxMinutes] = useState(300);
  const [marathonMovies, setMarathonMovies] = useState([]);
  const [knapsackResult, setKnapsackResult] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/movies')
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        if (data.length > 0) {
          setSearchValue(String(data[0].releaseYear));
        }
        // Filmele din CineLog si Problema Rucsacului (durata in minute + nota/prioritate)
        const mapped = data.map((m, index) => ({
          id: m.id,
          name: m.title,
          weight: 110 + ((index * 17) % 55), // durata estimata intre 110 si 165 min
          value: m.rating ? Math.round(Number(m.rating)) : 7, // nota din CineLog sau 7 implicit
          isWatched: m.isWatched,
        }));
        setMarathonMovies(mapped);
        setLoadingMovies(false);
      })
      .catch(() => setLoadingMovies(false));
  }, []);

  const parseCustomArray = () => {
    return rawInput
      .split(/[\s,;]+/)
      .map((x) => parseInt(x.trim(), 10))
      .filter((n) => !Number.isNaN(n));
  };

  const generateArray = () => {
    const size = Math.max(5, Math.min(2000, Number(arraySize) || 50));
    let arr = Array.from({ length: size }, () => Math.floor(Math.random() * 500) + 1);

    if (arrayType === 'sorted') arr.sort((a, b) => a - b);
    else if (arrayType === 'reversed') arr.sort((a, b) => b - a);
    else if (arrayType === 'nearly') {
      arr.sort((a, b) => a - b);
      if (arr.length > 3) [arr[1], arr[arr.length - 2]] = [arr[arr.length - 2], arr[1]];
    }

    setRawInput(arr.join(', '));
    setSortResults([]);
    setSearchResults([]);
  };

  const getKeyExtractor = () => {
    if (dataSource === 'custom') return (x) => x;
    if (sortField === 'rating') return (m) => Number(m.rating ?? 0);
    if (sortField === 'title') return (m) => m.title;
    return (m) => Number(m.releaseYear);
  };

  const getDataset = () => {
    return dataSource === 'cinelog' ? movies : parseCustomArray();
  };

  const handleRunAllSorts = () => {
    const data = getDataset();
    if (data.length === 0) return;

    const getKey = getKeyExtractor();
    const results = ALL_SORT_ALGORITHMS.map((algo) => algo.fn(data, getKey));
    setSortResults(results);
    setSortedPreview(results[0].sorted);
  };

  const handleRunSingleSort = (algoId) => {
    const data = getDataset();
    if (data.length === 0) return;

    const found = ALL_SORT_ALGORITHMS.find((a) => a.id === algoId);
    if (!found) return;

    const res = found.fn(data, getKeyExtractor());
    setSortResults([res]);
    setSortedPreview(res.sorted);
  };

  const handleRunSearches = () => {
    const data = getDataset();
    if (data.length === 0 || searchValue.trim() === '') return;

    const getKey = getKeyExtractor();
    const isStringSearch = dataSource === 'cinelog' && sortField === 'title';
    const target = isStringSearch ? searchValue.trim() : Number(searchValue);

    if (!isStringSearch && Number.isNaN(target)) return;

    // Sortam o copie pentru Cautarea Binara si prin Interpolare
    const sorted = [...data].sort((a, b) => {
      const ka = getKey(a);
      const kb = getKey(b);
      return typeof ka === 'string' ? ka.localeCompare(kb, 'ro', { sensitivity: 'base' }) : ka - kb;
    });

    setSortedPreview(sorted);

    setSearchResults([
      sequentialSearch(data, target, getKey),
      binarySearch(sorted, target, getKey),
      interpolationSearch(sorted, target, getKey),
    ]);
  };

  const updateMovieDuration = (id, newDuration) => {
    const val = Math.max(10, parseInt(newDuration, 10) || 120);
    setMarathonMovies((prev) => prev.map((m) => (m.id === id ? { ...m, weight: val } : m)));
    setKnapsackResult(null);
  };

  const updateMoviePriority = (id, newPriority) => {
    const val = Math.max(1, Math.min(10, parseInt(newPriority, 10) || 5));
    setMarathonMovies((prev) => prev.map((m) => (m.id === id ? { ...m, value: val } : m)));
    setKnapsackResult(null);
  };

  const handleSolveMarathon = () => {
    const cap = Math.max(30, parseInt(maxMinutes, 10) || 300);
    setKnapsackResult(solveKnapsack(marathonMovies, cap));
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.96)',
    borderRadius: '12px',
    padding: '22px',
    marginBottom: '24px',
    boxShadow: '0 6px 18px rgba(0,0,0,0.18)',
    color: '#0f172a',
  };

  const btnPrimary = {
    padding: '9px 16px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  const btnSecondary = {
    padding: '7px 12px',
    background: '#f1f5f9',
    color: '#0f172a',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  return (
    <div style={{ maxWidth: '1150px', margin: '0 auto', padding: '20px' }}>
      {/* HEADER */}
      <div style={cardStyle}>
        <h2 style={{ margin: '0 0 6px 0' }}>Analiză Algoritmi pe Catalogul CineLog</h2>
        <p style={{ margin: 0, color: '#475569', fontSize: '14px' }}>
          Testează și compară algoritmii de sortare, căutare și planificare a unui maraton de filme (Problema Rucsacului 0/1) direct pe filmele din baza de date CineLog sau pe seturi de date generate.
        </p>
      </div>

      {/* SECTIUNEA 1: SURSA DATELOR */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>1. Sursa datelor pentru Sortare și Căutare</h3>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
          <button
            type="button"
            onClick={() => {
              setDataSource('cinelog');
              setSortResults([]);
              setSearchResults([]);
            }}
            style={{
              ...btnSecondary,
              background: dataSource === 'cinelog' ? '#2563eb' : '#f1f5f9',
              color: dataSource === 'cinelog' ? '#fff' : '#0f172a',
            }}
          >
            Filmele din Catalogul CineLog ({movies.length} filme)
          </button>

          <button
            type="button"
            onClick={() => {
              setDataSource('custom');
              setSortResults([]);
              setSearchResults([]);
              setSearchValue('23');
            }}
            style={{
              ...btnSecondary,
              background: dataSource === 'custom' ? '#2563eb' : '#f1f5f9',
              color: dataSource === 'custom' ? '#fff' : '#0f172a',
            }}
          >
            Vector numeric de test (pentru volume mari)
          </button>
        </div>

        {dataSource === 'cinelog' ? (
          <div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
              <label style={{ fontWeight: '600', fontSize: '14px' }}>
                Criteriu de sortare / căutare:
                <select
                  value={sortField}
                  onChange={(e) => {
                    const f = e.target.value;
                    setSortField(f);
                    setSortResults([]);
                    setSearchResults([]);
                    if (movies.length > 0) {
                      if (f === 'releaseYear') setSearchValue(String(movies[0].releaseYear));
                      else if (f === 'rating') setSearchValue(String(movies[0].rating ?? 0));
                      else setSearchValue(movies[0].title);
                    }
                  }}
                  style={{ marginLeft: '8px', padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="releaseYear">Anul lansării</option>
                  <option value="rating">Nota acordată (1–10)</option>
                  <option value="title">Titlul filmului (alfabetic)</option>
                </select>
              </label>
            </div>

            {loadingMovies ? (
              <p style={{ color: '#64748b' }}>Se încarcă filmele din CineLog...</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {movies.map((m) => (
                  <span
                    key={m.id}
                    style={{
                      background: '#f1f5f9',
                      border: '1px solid #cbd5e1',
                      padding: '5px 10px',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }}
                  >
                    <strong>{m.title}</strong> ({m.releaseYear} • Notă: {m.rating ?? '-'})
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ fontSize: '14px', fontWeight: '600' }}>
                Dimensiune:
                <input
                  type="number"
                  min="5"
                  max="2000"
                  value={arraySize}
                  onChange={(e) => setArraySize(e.target.value)}
                  style={{ width: '75px', marginLeft: '6px', padding: '6px', borderRadius: '5px', border: '1px solid #cbd5e1' }}
                />
              </label>

              <select
                value={arrayType}
                onChange={(e) => setArrayType(e.target.value)}
                style={{ padding: '7px 10px', borderRadius: '5px', border: '1px solid #cbd5e1' }}
              >
                <option value="random">Aleatoriu</option>
                <option value="sorted">Deja sortat crescător</option>
                <option value="reversed">Sortat descrescător</option>
                <option value="nearly">Aproape sortat</option>
              </select>

              <button type="button" onClick={generateArray} style={btnSecondary}>
                Generează vector
              </button>
            </div>

            <textarea
              rows={2}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                fontFamily: 'monospace',
                fontSize: '13px',
                boxSizing: 'border-box',
              }}
            />
          </div>
        )}
      </div>

      {/* SECTIUNEA 2: SORTARI */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
          <h3 style={{ margin: 0 }}>2. Sortare Catalog (6 clasici + Shell Sort & Cocktail Sort)</h3>
          <button type="button" onClick={handleRunAllSorts} style={btnPrimary}>
            Compară Toți cei 8 Algoritmi
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {[
            { id: 'selection', label: 'Selection Sort' },
            { id: 'insertion', label: 'Insertion Sort' },
            { id: 'merge', label: 'Merge Sort' },
            { id: 'quick', label: 'Quick Sort' },
            { id: 'heap', label: 'Heap Sort' },
            { id: 'counting', label: 'Counting Sort' },
            { id: 'shell', label: 'Shell Sort (+1)' },
            { id: 'cocktail', label: 'Cocktail Sort (+2)' },
          ].map((item) => (
            <button key={item.id} type="button" onClick={() => handleRunSingleSort(item.id)} style={btnSecondary}>
              {item.label}
            </button>
          ))}
        </div>

        {sortResults.length > 0 && (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', textAlign: 'left', borderBottom: '2px solid #cbd5e1' }}>
                    <th style={{ padding: '10px' }}>Algoritm</th>
                    <th style={{ padding: '10px' }}>Comparații</th>
                    <th style={{ padding: '10px' }}>Interschimbări / Mutări</th>
                    <th style={{ padding: '10px' }}>Timp (ms)</th>
                  </tr>
                </thead>
                <tbody>
                  {sortResults.map((r, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '10px', fontWeight: '600' }}>
                        {r.name}
                        {r.note && <span style={{ display: 'block', fontSize: '11px', color: '#dc2626' }}>{r.note}</span>}
                      </td>
                      <td style={{ padding: '10px', fontFamily: 'monospace', fontWeight: '700' }}>{r.comparisons}</td>
                      <td style={{ padding: '10px', fontFamily: 'monospace' }}>{r.swaps}</td>
                      <td style={{ padding: '10px', fontFamily: 'monospace' }}>{r.timeMs} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '14px', padding: '12px', background: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <strong style={{ fontSize: '13px' }}>Ordinea rezultată după sortare:</strong>
              <div style={{ fontSize: '13px', marginTop: '6px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {dataSource === 'cinelog'
                  ? sortedPreview.map((m, idx) => (
                      <span key={idx} style={{ background: '#e0f2fe', color: '#0369a1', padding: '3px 8px', borderRadius: '5px', fontWeight: '600' }}>
                        {idx + 1}. {m.title} ({sortField === 'rating' ? `Notă ${m.rating ?? 0}` : m.releaseYear})
                      </span>
                    ))
                  : `[${sortedPreview.slice(0, 80).join(', ')}${sortedPreview.length > 80 ? ', ...' : ''}]`}
              </div>
            </div>
          </>
        )}
      </div>

      {/* SECTIUNEA 3: CAUTARI */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>3. Căutare în Catalog (Secvențială, Binară și prin Interpolare)</h3>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '16px' }}>
          <label style={{ fontWeight: '600', fontSize: '14px' }}>
            {dataSource === 'cinelog'
              ? `Valoare căutată (${sortField === 'releaseYear' ? 'An' : sortField === 'rating' ? 'Notă' : 'Titlu'}):`
              : 'Număr căutat:'}
            <input
              type={dataSource === 'cinelog' && sortField === 'title' ? 'text' : 'number'}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              style={{ width: '160px', marginLeft: '8px', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </label>
          <button type="button" onClick={handleRunSearches} style={btnPrimary}>
            Compară Metodele de Căutare
          </button>
        </div>

        {searchResults.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', textAlign: 'left', borderBottom: '2px solid #cbd5e1' }}>
                <th style={{ padding: '10px' }}>Metodă de căutare</th>
                <th style={{ padding: '10px' }}>Rezultat</th>
                <th style={{ padding: '10px' }}>Poziție / Element găsit</th>
                <th style={{ padding: '10px' }}>Comparații</th>
              </tr>
            </thead>
            <tbody>
              {searchResults.map((s, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '10px', fontWeight: '600' }}>
                    {s.name}
                    <span style={{ display: 'block', fontSize: '11px', color: '#64748b', fontWeight: '400' }}>{s.note}</span>
                  </td>
                  <td style={{ padding: '10px' }}>
                    <span style={{
                      padding: '3px 8px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: s.found ? '#dcfce7' : '#fee2e2',
                      color: s.found ? '#166534' : '#991b1b',
                    }}>
                      {s.found ? 'Găsit' : 'Negăsit'}
                    </span>
                  </td>
                  <td style={{ padding: '10px', fontSize: '13px' }}>
                    {s.found
                      ? dataSource === 'cinelog'
                        ? `Index ${s.index} — ${s.matchedItem.title}`
                        : `Index ${s.index}`
                      : '-'}
                  </td>
                  <td style={{ padding: '10px', fontFamily: 'monospace', fontWeight: '700' }}>{s.comparisons}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* SECTIUNEA 4: MARATON DE FILME (PROBLEMA RUCSACULUI 0/1) */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>4. Planificator Maraton CineLog — Problema Rucsacului 0/1 (Programare Dinamică)</h3>
        <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: '#475569' }}>
          Alege timpul total pe care îl ai la dispoziție pentru un maraton de filme. Algoritmul selectează filmele din catalogul tău astfel încât să nu depășești timpul și să obții scorul maxim de preferință.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
          <label style={{ fontWeight: '600', fontSize: '14px' }}>
            Timp disponibil (minute):
            <input
              type="number"
              min="30"
              max="1500"
              value={maxMinutes}
              onChange={(e) => {
                setMaxMinutes(e.target.value);
                setKnapsackResult(null);
              }}
              style={{ width: '90px', marginLeft: '8px', padding: '7px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            />
          </label>

          <button type="button" onClick={handleSolveMarathon} style={btnPrimary}>
            Optimizează Maratonul de Filme
          </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', marginBottom: '16px' }}>
          <thead>
            <tr style={{ background: '#f1f5f9', textAlign: 'left', borderBottom: '2px solid #cbd5e1' }}>
              <th style={{ padding: '8px' }}>Film din CineLog</th>
              <th style={{ padding: '8px' }}>Status</th>
              <th style={{ padding: '8px' }}>Durată (minute)</th>
              <th style={{ padding: '8px' }}>Scor / Prioritate (1–10)</th>
            </tr>
          </thead>
          <tbody>
            {marathonMovies.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '8px', fontWeight: '600' }}>{item.name}</td>
                <td style={{ padding: '8px', fontSize: '12px' }}>{item.isWatched ? 'Vizionat' : 'De văzut'}</td>
                <td style={{ padding: '8px' }}>
                  <input
                    type="number"
                    min="10"
                    max="400"
                    value={item.weight}
                    onChange={(e) => updateMovieDuration(item.id, e.target.value)}
                    style={{ width: '75px', padding: '4px 6px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                  />{' '}
                  min
                </td>
                <td style={{ padding: '8px' }}>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={item.value}
                    onChange={(e) => updateMoviePriority(item.id, e.target.value)}
                    style={{ width: '60px', padding: '4px 6px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                  />{' '}
                  / 10
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {knapsackResult && (
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '14px', borderRadius: '8px' }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#065f46' }}>Selecție Optimă pentru Maraton:</h4>
            <p style={{ margin: '0 0 6px 0' }}>
              <strong>Scor total obținut:</strong> {knapsackResult.maxValue} puncte |{' '}
              <strong>Durată totală:</strong> {knapsackResult.totalWeight} / {maxMinutes} minute
            </p>
            <p style={{ margin: '0 0 6px 0' }}>
              <strong>Filme recomandate în acest interval:</strong>{' '}
              {knapsackResult.selectedItems.length > 0
                ? knapsackResult.selectedItems.map((i) => `${i.name} (${i.weight} min, scor ${i.value})`).join(' • ')
                : 'Niciun film nu încape în timpul selectat.'}
            </p>
            <p style={{ margin: 0, fontSize: '13px', color: '#047857' }}>
              <strong>Operații efectuate de algoritm:</strong> {knapsackResult.comparisons} comparații și {knapsackResult.tableUpdates} actualizări în matricea de programare dinamică.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}