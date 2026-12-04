import './App.css'
import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailsPage from './pages/ProductDetailsPage'

export default function App() {
    return (
        <BrowserRouter>
            <header className="header">
                <span className="logo">Showroom Auto</span>
                <nav>
                    <NavLink to="/" end>
                        Acasă
                    </NavLink>
                    <NavLink to="/categories">Mărci</NavLink>
                    <NavLink to="/products">Mașini</NavLink>
                </nav>
            </header>

            <main className="container">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </BrowserRouter>
    )
}
