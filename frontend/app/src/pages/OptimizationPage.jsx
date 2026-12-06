import { useState } from 'react'
import './OptimizationPage.css'

const API_URL = (
  import.meta.env.VITE_API_URL
  || 'http://localhost:8080'
).replace(/\/$/, '')

export default function OptimizationPage() {
  const [costText, setCostText] = useState(
    '[[9,2,7],[6,4,3],[5,8,1]]'
  )

  const [capacity, setCapacity] = useState('7')

  const [itemsText, setItemsText] = useState(
    JSON.stringify(
      [
        { name: 'A', weight: 1, value: 1 },
        { name: 'B', weight: 3, value: 4 },
        { name: 'C', weight: 4, value: 5 },
        { name: 'D', weight: 5, value: 7 },
      ],
      null,
      2
    )
  )

  const [assignmentResult, setAssignmentResult] =
    useState(null)

  const [knapsackResult, setKnapsackResult] =
    useState(null)

  const [error, setError] = useState('')

  async function runAssignment(event) {
    event.preventDefault()
    setError('')
    setAssignmentResult(null)

    try {
      const cost = JSON.parse(costText)

      const response = await fetch(
        `${API_URL}/api/algorithms/assignment`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ cost }),
        }
      )

      const body = await response.json()

      if (!response.ok) {
        throw new Error(
          body.error || 'Calculul alocării a eșuat.'
        )
      }

      setAssignmentResult(body)
    } catch (exception) {
      setError(exception.message)
    }
  }

  async function runKnapsack(event) {
    event.preventDefault()
    setError('')
    setKnapsackResult(null)

    try {
      const items = JSON.parse(itemsText)

      const response = await fetch(
        `${API_URL}/api/algorithms/knapsack`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            capacity: Number(capacity),
            items,
          }),
        }
      )

      const body = await response.json()

      if (!response.ok) {
        throw new Error(
          body.error || 'Calculul rucsacului a eșuat.'
        )
      }

      setKnapsackResult(body)
    } catch (exception) {
      setError(exception.message)
    }
  }

  return (
    <section className="optimization-page">
      <h1>Optimizare combinatorie</h1>

      <p>
        Comparăm backtracking cu branch and bound pentru
        problema alocării și rezolvăm problema rucsacului
        0/1 prin programare dinamică.
      </p>

      {error && <p className="error">{error}</p>}

      <h2>Problema alocării</h2>

      <form onSubmit={runAssignment}>
        <label>
          Matricea costurilor
          <textarea
            value={costText}
            onChange={(event) =>
              setCostText(event.target.value)
            }
            rows={5}
          />
        </label>

        <button type="submit">
          Compară metodele
        </button>
      </form>

      {assignmentResult && (
        <div>
          <h3>Backtracking</h3>

          <ul>
            <li>
              Cost minim:{' '}
              {assignmentResult.backtracking.cost}
            </li>
            <li>
              Alocare:{' '}
              {assignmentResult.backtracking.assignment.join(
                ', '
              )}
            </li>
            <li>
              Noduri vizitate:{' '}
              {assignmentResult.backtracking.nodes}
            </li>
            <li>
              Durată:{' '}
              {assignmentResult.backtracking.timeMs} ms
            </li>
          </ul>

          <h3>Branch and bound</h3>

          <ul>
            <li>
              Cost minim:{' '}
              {assignmentResult.branchAndBound.cost}
            </li>
            <li>
              Alocare:{' '}
              {assignmentResult.branchAndBound.assignment.join(
                ', '
              )}
            </li>
            <li>
              Noduri vizitate:{' '}
              {assignmentResult.branchAndBound.nodes}
            </li>
            <li>
              Durată:{' '}
              {assignmentResult.branchAndBound.timeMs} ms
            </li>
          </ul>
        </div>
      )}

      <h2>Problema rucsacului 0/1</h2>

      <form onSubmit={runKnapsack}>
        <label>
          Capacitatea rucsacului
          <input
            type="number"
            min="0"
            value={capacity}
            onChange={(event) =>
              setCapacity(event.target.value)
            }
          />
        </label>

        <label>
          Lista obiectelor
          <textarea
            value={itemsText}
            onChange={(event) =>
              setItemsText(event.target.value)
            }
            rows={12}
          />
        </label>

        <button type="submit">
          Rezolvă rucsacul
        </button>
      </form>

      {knapsackResult && (
        <div>
          <h3>Rezultat</h3>

          <ul>
            <li>
              Valoare optimă: {knapsackResult.value}
            </li>
            <li>
              Obiecte alese:{' '}
              {knapsackResult.chosen.join(', ')}
            </li>
          </ul>
        </div>
      )}
    </section>
  )
}

