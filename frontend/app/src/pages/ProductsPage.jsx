import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api } from '../api.js'

const emptyForm = {
  brand: '',
  model: '',
  type: '',
  year: '',
  kilometers: '',
  fuel: '',
  engineCapacity: '',
  price: '',
}

// Pagina Masini: lista masinilor, adaugare cu campuri dedicate si stergere
function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  function loadProducts() {
    api.getProducts()
        .then((data) => setProducts(data))
        .catch((err) => setError(err.message))
  }

  useEffect(() => {
    loadProducts()
    api.getCategories()
        .then((data) => setCategories(data))
        .catch((err) => setError(err.message))
  }, [])

  // Actualizeaza campul modificat din formular
  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  // POST /api/products (combina detaliile tehnice in description)
  async function handleSubmit(event) {
    event.preventDefault()

    const details = [
      form.type,
      form.year,
      form.kilometers ? `${form.kilometers} km` : '',
      form.fuel,
      form.engineCapacity,
    ]
        .filter(Boolean)
        .join(', ')

    try {
      await api.createProduct({
        name: form.model,
        description: details,
        price: form.price,
        categoryId: Number(form.brand),
      })
      setForm(emptyForm)
      setError(null)
      setSuccess('Mașina a fost adăugată cu succes!')
      loadProducts()
    } catch (err) {
      setSuccess(null)
      setError(err.message)
    }
  }

  // DELETE /api/products/{id}
  async function handleDelete(id) {
    try {
      await api.deleteProduct(id)
      setError(null)
      setSuccess('Mașina a fost ștearsă cu succes!')
      loadProducts()
    } catch (err) {
      setSuccess(null)
      setError(err.message)
    }
  }

  return (
      <>
        <h1>Mașini second-hand</h1>

        {error && <div className="status status-error">{error}</div>}
        {success && <div className="status status-ok">{success}</div>}

        <section className="card">
          <h2>Adaugă o mașină</h2>
          <form onSubmit={handleSubmit} className="form form-grid">
            <select name="brand" value={form.brand} onChange={handleChange} required>
              <option value="">Alege marca</option>
              {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>

            <input
                name="model"
                value={form.model}
                onChange={handleChange}
                placeholder="Model (ex: Clio 3, Golf 6)"
                required
            />

            <select name="type" value={form.type} onChange={handleChange} required>
              <option value="">Alege caroseria</option>
              <option value="Sedan">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Break">Break / Combi</option>
              <option value="SUV">SUV</option>
              <option value="Coupe">Coupe</option>
            </select>

            <input
                name="year"
                value={form.year}
                onChange={handleChange}
                placeholder="An fabricație (ex: 2012)"
                type="number"
                min="1980"
                max="2026"
                required
            />

            <input
                name="kilometers"
                value={form.kilometers}
                onChange={handleChange}
                placeholder="Kilometraj (ex: 180000)"
                type="number"
                min="0"
                required
            />

            <select name="fuel" value={form.fuel} onChange={handleChange} required>
              <option value="">Alege combustibilul</option>
              <option value="Benzina">Benzină</option>
              <option value="Diesel">Diesel</option>
              <option value="Hibrid">Hibrid</option>
              <option value="Electric">Electric</option>
              <option value="GPL">GPL</option>
            </select>

            <input
                name="engineCapacity"
                value={form.engineCapacity}
                onChange={handleChange}
                placeholder="Capacitate motor (ex: 1.6)"
                required
            />

            <input
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Preț EUR (ex: 4500)"
                type="number"
                step="0.01"
                min="0"
                required
            />

            <button type="submit">Adaugă mașina</button>
          </form>
        </section>

        <section className="card">
          <h2>Lista mașinilor</h2>
          <table>
            <thead>
            <tr>
              <th>Marcă</th>
              <th>Model</th>
              <th>Detalii tehnice</th>
              <th>Preț (EUR)</th>
              <th></th>
            </tr>
            </thead>
            <tbody>
            {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.category.name}</td>
                  <td><Link to={`/produse/${product.id}`}>{product.name}</Link></td>
                  <td>{product.description || '-'}</td>
                  <td>{product.price}</td>
                  <td>
                    <button className="button-danger" onClick={() => handleDelete(product.id)}>Șterge</button>
                  </td>
                </tr>
            ))}
            </tbody>
          </table>
          {products.length === 0 && <p>Nu există mașini înregistrate.</p>}
        </section>
      </>
  )
}

export default ProductsPage
