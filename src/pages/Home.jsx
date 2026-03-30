import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-badge">
            <span className="badge-dot" />
            Social Impact Organisation · Reg. No. 2050
          </div>
          <h1 className="hero-title">
            Born to<br />
            <span className="hero-accent">Serve.</span>
          </h1>
          <p className="hero-sub">
            One passion, rise of great nation.<br />
            A voluntary movement building India's future through education.
          </p>
          <div className="hero-actions">
            <Link to="/join" className="btn-primary">Become a Member</Link>
            <Link to="/funding" className="btn-ghost">Support the Cause →</Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-n">7th–UG</span>
              <span className="stat-l">Students Served</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">1%</span>
              <span className="stat-l">Income Pledge</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-n">2018</span>
              <span className="stat-l">Active Since</span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container">
          <div className="label-row">
            <span className="section-label">About BSG</span>
          </div>
          <h2 className="section-heading">Who we are</h2>
          <p className="section-lead">
            Born to Serve Group is a social service organisation of voluntary youngsters
            committed to driving meaningful change — particularly in bringing the
            transformative power of education to underserved communities across rural India.
          </p>
        </div>
      </section>

      {/* Origin */}
      <section className="section dark-section">
        <div className="container">
          <div className="label-row">
            <span className="section-label">Our Story</span>
          </div>
          <h2 className="section-heading">The Origin</h2>
          <div className="two-col">
            <p>
              Most children in rural areas stop their education at some point — some never
              went to school at all. The root problem is a lack of awareness among children
              and parents, and a lack of knowledge about what comes after completing
              an education.
            </p>
            <p>
              A group of passionate youngsters came together to change this — creating
              awareness, teaching opportunities at every stage of education, and showing a
              path forward. Starting as the <strong className="hl">Village Knowledge Center</strong>,
              this group was eventually named <strong className="hl">Born to Serve Group (BSG)</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <div className="container">
          <div className="label-row">
            <span className="section-label">Principles</span>
          </div>
          <h2 className="section-heading">What drives us</h2>
          <div className="cards-grid">
            <div className="card card-accent-teal">
              <div className="card-icon teal-icon">🌱</div>
              <h3>Self Sustainism</h3>
              <p>
                We equip individuals with knowledge and skills — not material handouts.
                At BSG we make individuals stand on their own feet through mentorship,
                career guidance, and village libraries.
              </p>
              <blockquote className="card-quote">
                "Teaching people how to fish is better than giving them fish."
              </blockquote>
            </div>
            <div className="card card-accent-indigo">
              <div className="card-icon indigo-icon">🔗</div>
              <h3>Hierarchical Service</h3>
              <p>
                Service received must be passed on. Those who benefit from BSG are
                expected to give back — creating an ever-growing chain of upliftment
                through the community.
              </p>
            </div>
            <div className="card card-accent-amber">
              <div className="card-icon amber-icon">🎯</div>
              <h3>Vision</h3>
              <p>
                A laser-focused mission: educate from grade 7 through undergraduate level,
                and open doors to employment for motivated youngsters across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="section dark-section">
        <div className="container">
          <div className="label-row">
            <span className="section-label">Motivation</span>
          </div>
          <h2 className="section-heading">Why join BSG?</h2>
          <div className="why-list">
            <div className="why-item">
              <span className="why-num">01</span>
              <div>
                <h4>True Satisfaction</h4>
                <p>By serving through brotherhood, you gain the fulfilment that no career or possession can replace.</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-num">02</span>
              <div>
                <h4>Skill Growth</h4>
                <p>Active engagement in BSG sharpens your social networking, communication, and leadership abilities.</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-num">03</span>
              <div>
                <h4>Personal Excellence</h4>
                <p>When you practice what you preach, you unknowingly adopt habits that make you a better person.</p>
              </div>
            </div>
          </div>
          <div style={{ marginTop: '2.5rem' }}>
            <Link to="/join" className="btn-primary">Join the Movement</Link>
          </div>
        </div>
      </section>

      {/* Career Guidance Banner */}
      <section className="section">
        <div className="container">
          <div className="banner">
            <div className="banner-content">
              <span className="section-label">Impact</span>
              <h3>Gajwel Chapter — Career Guidance 2018–19</h3>
              <p>
                BSG conducted a comprehensive Career Guidance programme for the Gajwel
                Division, creating educational awareness and employment pathways for
                hundreds of students in the region.
              </p>
            </div>
            <div className="banner-icon" aria-hidden="true">📍</div>
          </div>
        </div>
      </section>
    </>
  )
}
