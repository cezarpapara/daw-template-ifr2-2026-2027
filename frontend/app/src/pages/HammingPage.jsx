import {useState} from 'react'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

export default function HammingPage() {
  const [data, setData] = useState('0100')
  const [received, setReceived] = useState('1001110')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setResult(null)

    try {
      const response = await fetch(
        `${API_URL}/api/algorithms/coding/hamming`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            data,
            received,
          }),
        }
      )

      const body = await response.json()

      if (!response.ok) {
        throw new Error(body.error || 'Cererea nu a reușit.')
      }

      setResult(body)
    } catch (exception) {
      setError(exception.message)
    }
  }

  return (
    <section>
      <h1>Detectarea și corectarea erorilor</h1>

      <p>
        Codul Hamming (7,4) folosește 4 biți de date și
        3 biți de control. Poate corecta o eroare produsă
        într-un singur bit.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Datele inițiale – exact 4 biți
          <input
            value={data}
            onChange={(event) => setData(event.target.value)}
            maxLength={4}
            placeholder="0100"
          />
        </label>

        <label>
          Cuvântul primit – exact 7 biți
          <input
            value={received}
            onChange={(event) => setReceived(event.target.value)}
            maxLength={7}
            placeholder="1001110"
          />
        </label>

        <button type="submit">
          Verifică și corectează
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div>
          <h2>Rezultat</h2>

          <ul>
            <li>Date inițiale: {result.data}</li>
            <li>Codificare corectă: {result.encoded}</li>
            <li>Cuvânt primit: {result.received}</li>
            <li>Sindrom: {result.decoded.syndrome}</li>
            <li>
              Poziția erorii:{' '}
              {result.decoded.errorPosition ?? 'nicio eroare'}
            </li>
            <li>Cod corectat: {result.decoded.corrected}</li>
            <li>Date recuperate: {result.decoded.data}</li>
            <li>
              Valoarea zecimală: {result.decoded.dataDecimal}
            </li>
          </ul>
        </div>
      )}
    </section>
  )
}
