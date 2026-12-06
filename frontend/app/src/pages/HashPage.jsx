import { useState } from 'react'

const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:8080'

function HashPage() {
  const [keysText, setKeysText] = useState(
    'ana, mere, pere, prune, caise'
  )
  const [capacity, setCapacity] = useState(4)
  const [maxLoad, setMaxLoad] = useState(0.75)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()

    const keys = keysText
      .split(',')
      .map((key) => key.trim())
      .filter((key) => key !== '')

    if (keys.length === 0) {
      setError('Introdu cel putin o cheie.')
      setResult(null)
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(
        `${API_BASE}/api/algorithms/hash`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            keys,
            capacity: Number(capacity),
            maxLoad: Number(maxLoad),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Tabela de dispersie nu a putut fi generata.'
        )
      }

      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '24px',
      }}
    >
      <h1>Tabela de dispersie</h1>

      <p>
        Introdu cheile separate prin virgulă. Aplicația va afișa
        gălețile, coliziunile și redimensionările.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <label>
          Chei separate prin virgulă
          <textarea
            value={keysText}
            onChange={(event) => setKeysText(event.target.value)}
            rows="4"
            style={{
              display: 'block',
              width: '100%',
              marginTop: '6px',
            }}
          />
        </label>

        <label>
          Capacitatea inițială
          <input
            type="number"
            min="1"
            max="1024"
            value={capacity}
            onChange={(event) => setCapacity(event.target.value)}
            style={{
              display: 'block',
              width: '100%',
              marginTop: '6px',
            }}
          />
        </label>

        <label>
          Pragul de încărcare
          <input
            type="number"
            min="0.1"
            step="0.05"
            value={maxLoad}
            onChange={(event) => setMaxLoad(event.target.value)}
            style={{
              display: 'block',
              width: '100%',
              marginTop: '6px',
            }}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Se încarcă...' : 'Inserează'}
        </button>
      </form>

      {error && (
        <p style={{ color: 'crimson' }}>
          {error}
        </p>
      )}

      {result && (
        <section>
          <h2>Rezultat</h2>

          <ul>
            <li>Capacitate: {result.capacity}</li>
            <li>Număr de chei: {result.size}</li>
            <li>Factor de încărcare: {result.loadFactor}</li>
            <li>Coliziuni: {result.collisions}</li>
            <li>Redimensionări: {result.resizes}</li>
          </ul>

          <h2>Găleți</h2>

          <div
            style={{
              display: 'grid',
              gap: '10px',
            }}
          >
            {result.buckets.map((bucket, index) => (
              <div
                key={index}
                style={{
                  border: '1px solid #cccccc',
                  borderRadius: '6px',
                  padding: '10px',
                  overflowWrap: 'anywhere',
                }}
              >
                <strong>Găleata {index}:</strong>{' '}
                {bucket.length > 0 ? bucket.join(', ') : 'goală'}
              </div>
            ))}
          </div>

          <h2>Poziția fiecărei chei</h2>

          <ul>
            {Object.entries(result.hashes).map(
              ([key, index]) => (
                <li key={key}>
                  {key}: găleata {index}
                </li>
              )
            )}
          </ul>
        </section>
      )}
    </main>
  )
}

export default HashPage
