import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">BSG</div>
          <div className="footer-brand-text">
            <strong>Born to Serve Group</strong>
            <span>One passion, rise of great nation.</span>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/funding">Funding</Link>
          <Link to="/join">Join Us</Link>
        </div>
      </div>
    </footer>
  )
}
