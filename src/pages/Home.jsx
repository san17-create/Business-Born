import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <p className="hero-reg">Reg. No. 2050</p>
          <h1>Born to Serve Group</h1>
          <p className="hero-tagline">One passion, rise of great nation.</p>
          <div className="hero-cta">
            <Link to="/join" className="btn-primary">Join BSG</Link>
            <Link to="/funding" className="btn-outline">Support Us</Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <p className="section-intro">
            Born to Serve Group is a social service organisation of voluntary youngsters
            who have taken it upon themselves to be genuinely helpful to society — especially
            in bringing the power of education to those who need it most.
          </p>
        </div>
      </section>

      {/* Origin */}
      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">The Origin of Born To Serve</h2>
          <div className="text-block">
            <p>
              Most children in rural areas stop their education at some point due to many
              reasons — some never went to school at all. The main problem is a lack of
              awareness among children and their parents. The second is a lack of knowledge
              about what to do after completing education.
            </p>
            <p>
              A group came together and decided to create awareness about education in
              society — teaching how it would be helpful in different ways, highlighting
              the importance of education, and explaining all the opportunities available
              at every level.
            </p>
            <p>
              The group initially started with a <strong>Village Knowledge Center</strong>,
              giving tuition to poor students and providing useful reference books. This
              group was eventually named <strong>"Born to Serve Group" (BSG)</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Fundamental Principles</h2>
          <div className="principles-grid">
            <div className="principle-card">
              <div className="principle-icon">🌱</div>
              <h3>Self Sustainism</h3>
              <p>
                We give knowledge and skills to help individuals improve their own lives,
                rather than satisfying their material needs. As the saying goes —
                <em> "Teaching people how to fish is better than giving them fish."</em>
              </p>
            </div>
            <div className="principle-card">
              <div className="principle-icon">🔗</div>
              <h3>Hierarchical Service</h3>
              <p>
                Service once received must be passed on. Those who benefit from BSG
                are encouraged to contribute back to society and help others in turn.
              </p>
            </div>
            <div className="principle-card">
              <div className="principle-icon">🎯</div>
              <h3>Vision</h3>
              <p>
                A well-defined focus on the upliftment of society — from 7th grade to
                undergraduate students — and showing employment opportunities to youngsters
                who are seeking and motivated.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="section alt-bg">
        <div className="container">
          <h2 className="section-title">Why Join BSG?</h2>
          <ul className="why-list">
            <li>
              <span className="bullet">✦</span>
              By serving through brotherhood, you gain the satisfaction that truly matters.
            </li>
            <li>
              <span className="bullet">✦</span>
              Your social networking, communication and other skill sets improve through active engagement.
            </li>
            <li>
              <span className="bullet">✦</span>
              By practising what you preach, you adopt good habits knowingly or unknowingly.
            </li>
          </ul>
          <div className="why-cta">
            <Link to="/join" className="btn-primary">Become a Member</Link>
          </div>
        </div>
      </section>

      {/* Career Guidance */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Gajwel Chapter — Career Guidance 2018–19</h2>
          <p>
            BSG conducted a Career Guidance programme for the Gajwel Division in 2018–19,
            bringing educational and employment awareness to students in the region.
            This reflects our commitment to hands-on, community-driven service.
          </p>
        </div>
      </section>
    </>
  )
}
