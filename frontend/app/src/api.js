// Toate cererile catre backend sunt grupate aici, intr-un singur loc.
// Adresa backend-ului vine din fisierul .env (VITE_API_URL).
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

// Functie generala: trimite cererea si intoarce raspunsul JSON (sau arunca o eroare)
async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  // 204 = "No Content" (de exemplu dupa stergere): nu exista JSON in raspuns
  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    // Erorile de validare vin ca { errors: { camp: mesaj } }
    const fields = data.errors ?? {}
    const error = new Error(Object.values(fields).join(' ') || data.error || `Eroare ${response.status}`)
    error.fields = fields
    throw error
  }
  return data
}

export const api = {
  url: API_URL,

  // GET /api/health
  getHealth: () => request('/api/health'),

  // GET /api/categories
  getCategories: () => request('/api/categories'),

  // POST /api/categories
  createCategory: (category) =>
    request('/api/categories', { method: 'POST', body: JSON.stringify(category) }),

  // GET /api/products
  getProducts: () => request('/api/products'),

  // GET /api/products/{id}
  getProduct: (id) => request(`/api/products/${id}`),

  // POST /api/products
  createProduct: (product) =>
    request('/api/products', { method: 'POST', body: JSON.stringify(product) }),

  // DELETE /api/products/{id}
  deleteProduct: (id) => request(`/api/products/${id}`, { method: 'DELETE' }),

  // ---------------- Jurnal de service auto ----------------
  getVehicles: () => request('/api/vehicles'),
  getVehicle: (id) => request(`/api/vehicles/${id}`),
  createVehicle: (v) => request('/api/vehicles', { method: 'POST', body: JSON.stringify(v) }),
  updateVehicle: (id, v) => request(`/api/vehicles/${id}`, { method: 'PUT', body: JSON.stringify(v) }),
  deleteVehicle: (id) => request(`/api/vehicles/${id}`, { method: 'DELETE' }),

  getServices: (vehicleId) => request(`/api/vehicles/${vehicleId}/services`),
  createService: (s) => request('/api/services', { method: 'POST', body: JSON.stringify(s) }),
  updateService: (id, s) => request(`/api/services/${id}`, { method: 'PUT', body: JSON.stringify(s) }),
  deleteService: (id) => request(`/api/services/${id}`, { method: 'DELETE' }),

  // ---------------- Algoritmi (Proiectarea algoritmilor) ----------------

  // GET /api/algorithms/sort/methods
  getSortMethods: () => request('/api/algorithms/sort/methods'),

  // POST /api/algorithms/sort   { method, values, steps }
  runSort: (method, values, steps = true) =>
    request('/api/algorithms/sort', { method: 'POST', body: JSON.stringify({ method, values, steps }) }),

  // POST /api/algorithms/sort/benchmark   { methods, sizes, order, repeat }
  runBenchmark: (options) =>
    request('/api/algorithms/sort/benchmark', { method: 'POST', body: JSON.stringify(options) }),

  // GET /api/algorithms/search/methods
  getSearchMethods: () => request('/api/algorithms/search/methods'),

  // POST /api/algorithms/search   { method, values, target, steps }
  runSearch: (method, values, target, steps = true) =>
    request('/api/algorithms/search', { method: 'POST', body: JSON.stringify({ method, values, target, steps }) }),
}

// --- Recenzii (laboratorul 09) ---
// Adresa backend-ului fără „/api” la final, oricum ar fi scrisă în .env.
const REVIEWS_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8080')
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');
// Transformă un răspuns cu eroare într-un obiect Error cu mesaj citibil.
async function reviewError(res) {
  const body = await res.json().catch(() => ({}));
  const fields = body.errors || {};
  const message = Object.values(fields).join(' ')
    || body.error || `Eroare ${res.status}`;
  const error = new Error(message);
  error.fields = fields; // erorile pe câmpuri (le folosim în laboratorul 10)
  return error;
}
export async function getReviews(productId) {
  const res = await fetch(`${REVIEWS_BASE}/api/products/${productId}/reviews`);
  if (!res.ok) throw await reviewError(res);
  return res.json();
}
export async function createReview(data) {
  const res = await fetch(`${REVIEWS_BASE}/api/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw await reviewError(res);
  return res.json();
}
export async function deleteReview(id) {
  const url = `${REVIEWS_BASE}/api/reviews/${id}`;
  const res = await fetch(url, { method: 'DELETE' });
  if (!res.ok) throw await reviewError(res);
}