import { useState } from 'react'

const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:8080'

function HuffmanPage() {
  const [text, setText] = useState('MISSISSIPPI')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()

    if (text === '') {
      setError('Introdu un text.')
      setResult(null)
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(
        `${API_BASE}/api/algorithms/coding/huffman`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.error || 'Codificarea Huffman nu a putut fi realizată.'
        )
      }

      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function displaySymbol(symbol) {
    if (symbol === ' ') {
      return '[spațiu]'
    }

    if (symbol === '\n') {
      return '[linie nouă]'
    }

    return symbol
  }

  return (
    <main
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '24px',
      }}
    >
      <h1>Codificarea Huffman</h1>

      <p>
        Introdu un text pentru a genera frecvențele, codurile și
        șirul de biți Huffman.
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
          Text
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows="5"
            maxLength="10000"
            style={{
              display: 'block',
              width: '100%',
              marginTop: '6px',
            }}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Se încarcă...' : 'Codifică'}
        </button>
      </form>

      {error && (
        <p style={{ color: 'crimson' }}>
          {error}
        </p>
      )}

      {result && (
        <section>
          <h2>Comparația numărului de biți</h2>

          <ul>
            <li>ASCII: {result.asciiBits} biți</li>
            <li>
              Cod cu lungime fixă: {result.fixedLengthBits} biți
            </li>
            <li>Huffman: {result.bits} biți</li>
            <li>
              Decodificare corectă:{' '}
              {result.decodedOk ? 'da' : 'nu'}
            </li>
          </ul>

          <h2>Simboluri și coduri</h2>

          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      border: '1px solid #cccccc',
                      padding: '8px',
                    }}
                  >
                    Simbol
                  </th>
                  <th
                    style={{
                      border: '1px solid #cccccc',
                      padding: '8px',
                    }}
                  >
                    Frecvență
                  </th>
                  <th
                    style={{
                      border: '1px solid #cccccc',
                      padding: '8px',
                    }}
                  >
                    Cod
                  </th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(result.frequencies).map(
                  ([symbol, frequency]) => (
                    <tr key={symbol}>
                      <td
                        style={{
                          border: '1px solid #cccccc',
                          padding: '8px',
                        }}
                      >
                        {displaySymbol(symbol)}
                      </td>
                      <td
                        style={{
                          border: '1px solid #cccccc',
                          padding: '8px',
                        }}
                      >
                        {frequency}
                      </td>
                      <td
                        style={{
                          border: '1px solid #cccccc',
                          padding: '8px',
                        }}
                      >
                        {result.codes[symbol]}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>

          <h2>Șirul codificat</h2>

          <p
            style={{
              border: '1px solid #cccccc',
              borderRadius: '6px',
              padding: '12px',
              overflowWrap: 'anywhere',
              fontFamily: 'monospace',
            }}
          >
            {result.encoded}
          </p>

          <h2>Unificările arborelui</h2>

          <ol>
            {result.merges.map((merge, index) => (
              <li key={index}>{merge}</li>
            ))}
          </ol>
        </section>
      )}
    </main>
  )
}

export default HuffmanPage
