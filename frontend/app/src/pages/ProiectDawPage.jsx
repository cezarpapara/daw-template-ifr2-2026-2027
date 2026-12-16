import './ProiectDaw.css'
import { NavLink } from 'react-router'

function ProiectDawPage() {
    return (
        <div className="dark-mode">
            <header className="navigation">
                <NavLink to="/proiect" className="cave-logo">
                    PlaceHolder 
                </NavLink>

                <nav className="cave-nav-links">
                    <NavLink to="/proiect" end>Home</NavLink>
                    <NavLink to="/proiect/writeups">Writeups</NavLink>
                    <NavLink to="/proiect/about">About</NavLink>
                    <NavLink to="/proiect/contact">Contact</NavLink>
                </nav>

                <NavLink to="/login" className="login-button">
                    Login
                </NavLink>
            </header>
        </div>
    )
}

export default ProiectDawPage