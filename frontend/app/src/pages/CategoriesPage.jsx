import { useEffect, useState } from 'react'
import { api } from '../api.js'

// Pagina Marci masini: lista marcilor + formular de adaugare
function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  // Incarca lista de marci de la backend
  function loadCategories() {
    api.getCategories()
        .then((data) => setCategories(data))
        .catch((err) => setError(err.message))
  }

  useEffect(() => {
    loadCategories()
  }, [])

  // Trimite formularul: POST /api/categories
  async function handleSubmit(event) {
    event.preventDefault() // opreste reincarcarea paginii
    try {
      await api.createCategory({ name })
      setName('')
      setError(null)
      setSuccess('Marca a fost adaugata cu succes!')
      loadCategories()
    } catch (err) {
      setSuccess(null)
      setError(err.message)
    }
  }

  return (
      <>
        <h1>Mărci mașini</h1>

        {error && <div className="status status-error">{error}</div>}
        {success && <div className="status status-ok">{success}</div>}

        <section className="card">
          <h2>Adaugă o marcă</h2>
          <form onSubmit={handleSubmit} className="form">
            <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Numele mărcii (ex:Audi da nu vedi)"
                required
            />
            <button type="submit">Adaugă</button>
          </form>
        </section>

        <section className="card">
          <h2>Lista mărcilor</h2>
          <table>
            <thead>
            <tr>
              <th>ID</th>
              <th>Marcă</th>
              <th>Număr mașini</th>
            </tr>
            </thead>
            <tbody>
            {categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.id}</td>
                  <td>{category.name}</td>
                  <td>{category.productCount}</td>
                </tr>
            ))}
            </tbody>
          </table>
          {categories.length === 0 && <p>Nu există mărci înregistrate.</p>}
        </section>
      </>
  )
}

export default CategoriesPage
