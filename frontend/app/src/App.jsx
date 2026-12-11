import { NavLink, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import CategoriesPage from './pages/CategoriesPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import ProductDetailsPage from './pages/ProductDetailsPage.jsx'
import SortingPage from './pages/SortingPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import ComplexityPage from './pages/ComplexityPage.jsx'
import BooksPage from './pages/BooksPage.jsx'
import HashPage from './pages/HashPage.jsx'
import HuffmanPage from './pages/HuffmanPage.jsx'
import HammingPage from './pages/HammingPage.jsx'
import OptimizationPage from './pages/OptimizationPage.jsx'
import './App.css'
import AlgorithmProjectPage from './pages/AlgorithmProjectPage.jsx'

// Structura comuna a tuturor paginilor: meniul de sus + pagina curenta
function App() {
  return (
    <>
      <header className="header">
        <span className="logo">DAW</span>
        <nav>
          <NavLink to="/" end>Acasa</NavLink>
          <NavLink to="/categorii">Categorii</NavLink>
          <NavLink to="/produse">Produse</NavLink>
          <NavLink to="/biblioteca">Biblioteca</NavLink>
          <NavLink to="/proiect-algoritmi">Proiect PA</NavLink>
          {/* Proiectarea algoritmilor */}
          <NavLink to="/sortare">Sortare</NavLink>
          <NavLink to="/cautare">Cautare</NavLink>
          <NavLink to="/complexitate">Complexitate</NavLink>
          <NavLink to="/dispersie">Dispersie</NavLink>
          <NavLink to="/compresie">Compresie</NavLink>
          <NavLink to="/erori">Erori</NavLink>
          <NavLink to="/optimizare">Optimizare</NavLink>
        </nav>
      </header>

      <main className="container">
        {/* Fiecare adresa (URL) afiseaza o alta pagina */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categorii" element={<CategoriesPage />} />
          <Route path="/produse" element={<ProductsPage />} />
          <Route path="/produse/:id" element={<ProductDetailsPage />} />
          <Route path="/biblioteca" element={<BooksPage />} />
          <Route path="/proiect-algoritmi" element={<AlgorithmProjectPage />} />
          <Route path="/sortare" element={<SortingPage />} />
          <Route path="/cautare" element={<SearchPage />} />
          <Route path="/complexitate" element={<ComplexityPage />} />
          <Route path="/dispersie" element={<HashPage />} />
          <Route path="/compresie" element={<HuffmanPage />} />
          <Route path="/erori" element={<HammingPage />} />
          <Route path="/optimizare" element={<OptimizationPage />} />
          <Route path="*" element={<p>Pagina nu exista.</p>} />
        </Routes>
      </main>
    </>
  )
}

export default App
