import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <img src="/bsg-logo.png" alt="BSG Logo" className="brand-logo-img" />
          <div>
            <div className="brand-name">Born to Serve Group</div>
            <div className="brand-tag">Reg. No. 2050</div>
          </div>
        </Link>
        <nav className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
          <NavLink to="/programs" className={({ isActive }) => isActive ? 'active' : ''}>Programs</NavLink>
          <NavLink to="/funding" className={({ isActive }) => isActive ? 'active' : ''}>Funding</NavLink>
          <NavLink to="/join" className={({ isActive }) => `navbar-join ${isActive ? 'active' : ''}`}>Join Us</NavLink>
        </nav>
      </div>
    </header>
  )
}
