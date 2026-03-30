import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-bsg">BSG</span>
          <span className="brand-text">Born to Serve Group</span>
        </Link>
        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/funding" className={({ isActive }) => isActive ? 'active' : ''}>Funding</NavLink>
          <NavLink to="/join" className={({ isActive }) => isActive ? 'active' : ''}>Join Us</NavLink>
        </nav>
      </div>
    </header>
  )
}
