import './About.css'

const values = [
  {
    icon: '🌱',
    title: 'Self Sustainism',
    color: 'teal',
    desc: 'Give knowledge and skills, not material handouts. We make individuals stand on their own feet through mentorship, career guidance, and village libraries. "Teaching people how to fish is better than giving them fish."',
  },
  {
    icon: '🔗',
    title: 'Hierarchical Service',
    color: 'indigo',
    desc: 'Service once received must be passed on. Those who benefit from BSG are expected to give back to the community — creating an ever-growing chain of social upliftment.',
  },
  {
    icon: '🎯',
    title: 'Focused Vision',
    color: 'amber',
    desc: 'A laser-focused mission: educate students from grade 7 through undergraduate, and open employment doors for motivated youngsters across rural India.',
  },
]

const team = [
  { role: 'Founder & Lead', desc: 'Visionary behind BSG\'s founding mission and community outreach.' },
  { role: 'Career Guidance Head', desc: 'Leads career counselling sessions and mentorship programmes.' },
  { role: 'Village Library Coordinator', desc: 'Manages library setup and book distribution across rural centres.' },
  { role: 'Fund & Finance Lead', desc: 'Oversees transparent collection and utilisation of all contributions.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="ph-glow-right" aria-hidden="true" />
        <div className="container ph-inner">
          <span className="section-label">Who We Are</span>
          <h1>About BSG</h1>
          <p>A movement of voluntary youngsters committed to driving change through education and community service across rural India.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="about-story">
            <div className="story-text">
              <div className="label-row"><span className="section-label">Origin</span></div>
              <h2 className="section-heading">How it all began</h2>
              <p>
                Most children in rural areas stop their education at some point — some never
                attend school at all. The root cause is a lack of awareness among children
                and parents, and a lack of knowledge about what opportunities follow education.
              </p>
              <p>
                A group of passionate youngsters decided to change this. They set out to create
                awareness, teach the importance of education, and show the path of opportunities
                at every stage. They started with a <strong className="hl">Village Knowledge Center</strong>,
                providing free tuition and books to poor students.
              </p>
              <p>
                Over time, this effort grew into a named movement —
                <strong className="hl"> Born to Serve Group (BSG)</strong> — guided by
                structure, principle, and a deep love for community.
              </p>
            </div>
            <div className="story-aside">
              <div className="story-card">
                <img src="/bsg-logo.png" alt="Born to Serve Group" className="story-logo" />
                <div className="story-card-body">
                  <div className="story-stat-row">
                    <div className="story-stat">
                      <span className="sn">2018</span>
                      <span className="sl">Founded</span>
                    </div>
                    <div className="story-stat">
                      <span className="sn">2050</span>
                      <span className="sl">Reg. No.</span>
                    </div>
                  </div>
                  <p className="story-tagline">"One passion, rise of great nation."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section dark-section">
        <div className="container">
          <div className="label-row"><span className="section-label">Principles</span></div>
          <h2 className="section-heading">What drives every decision</h2>
          <div className="values-grid">
            {values.map(v => (
              <div className={`value-card value-${v.color}`} key={v.title}>
                <div className={`value-icon ${v.color}-icon`}>{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="section">
        <div className="container">
          <div className="label-row"><span className="section-label">Motivation</span></div>
          <h2 className="section-heading">Why volunteers join BSG</h2>
          <div className="reasons-row">
            <div className="reason">
              <span className="reason-icon">🤝</span>
              <h4>True Satisfaction</h4>
              <p>Serving through brotherhood gives you the fulfilment that no career milestone can match.</p>
            </div>
            <div className="reason">
              <span className="reason-icon">📈</span>
              <h4>Personal Growth</h4>
              <p>Active engagement sharpens communication, social networking, and leadership skills.</p>
            </div>
            <div className="reason">
              <span className="reason-icon">✨</span>
              <h4>Positive Habits</h4>
              <p>Practising what you preach leads you — knowingly or unknowingly — to a better version of yourself.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section dark-section">
        <div className="container">
          <div className="label-row"><span className="section-label">Leadership</span></div>
          <h2 className="section-heading">Driving the mission</h2>
          <div className="team-grid">
            {team.map((m, i) => (
              <div className="team-card" key={i}>
                <div className="team-avatar">{i + 1}</div>
                <div>
                  <h4>{m.role}</h4>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
