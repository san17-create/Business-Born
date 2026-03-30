import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/bsg-logo.png" alt="BSG Logo" className="footer-logo" />
            <div>
              <div className="footer-brand-name">Born to Serve Group</div>
              <div className="footer-brand-tag">One passion, rise of great nation.</div>
            </div>
          </div>
          <div className="footer-nav-grid">
            <div className="footer-nav-col">
              <span className="footer-nav-title">Organisation</span>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/programs">Programs</Link>
            </div>
            <div className="footer-nav-col">
              <span className="footer-nav-title">Get Involved</span>
              <Link to="/funding">Funding</Link>
              <Link to="/join">Join Us</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Born to Serve Group · Reg. No. 2050</span>
          <span className="footer-bottom-tag">Social Impact · Education · India</span>
        </div>
      </div>
    </footer>
  )
}
