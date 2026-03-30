import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>Born to Serve Group (BSG)</strong>
          <p>Reg. No. 2050 &nbsp;·&nbsp; One passion, rise of great nation.</p>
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
