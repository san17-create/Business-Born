import { Link } from 'react-router-dom'
import './Programs.css'

const programs = [
  {
    id: '01',
    icon: '🏫',
    title: 'Village Knowledge Center',
    color: 'teal',
    status: 'Active',
    desc: 'Where BSG began. Free tuition is provided to poor students in rural villages, along with curated reference books and study materials. Volunteer tutors hold regular sessions to ensure no child is left behind.',
    tags: ['Free Tuition', 'Study Materials', 'Rural Outreach'],
  },
  {
    id: '02',
    icon: '🧭',
    title: 'Career Guidance Programme',
    color: 'indigo',
    status: 'Active',
    desc: 'Structured career counselling sessions for students from grade 7 through undergraduate level. BSG advisors map out opportunities, entrance exams, scholarship paths, and employment routes for every stage of education.',
    tags: ['Grade 7–UG', 'Scholarship Help', 'Employment Paths'],
    highlight: 'Gajwel Chapter ran in 2018–19',
  },
  {
    id: '03',
    icon: '📚',
    title: 'Village Library Initiative',
    color: 'amber',
    status: 'Expanding',
    desc: 'Setting up permanent, accessible libraries in underserved villages. Books, digital resources, and periodicals are made available to anyone who walks in — breaking the cycle of information poverty.',
    tags: ['Free Access', 'Rural Libraries', 'Digital Resources'],
  },
  {
    id: '04',
    icon: '🤝',
    title: 'Mentorship Network',
    color: 'teal',
    status: 'Active',
    desc: 'Experienced BSG alumni and professionals are paired with students who need guidance. Sessions cover academic decisions, career planning, interview preparation, and life skills.',
    tags: ['Alumni Network', 'Career Planning', 'Life Skills'],
  },
  {
    id: '05',
    icon: '🏆',
    title: 'BSG Competitions',
    color: 'indigo',
    status: 'Periodic',
    desc: 'Periodic academic and skill-based competitions for students in the BSG community. Winners receive prize money funded by BSG contributions, motivating students to aim higher.',
    tags: ['Academic Contests', 'Prize Money', 'Skill Building'],
  },
  {
    id: '06',
    icon: '🧑‍🏫',
    title: 'Permanent Tutor Programme',
    color: 'amber',
    status: 'Planned',
    desc: 'An upcoming initiative to place dedicated, funded tutors permanently in villages — creating a stable, long-term educational presence. Funded through community contributions following the 1% principle.',
    tags: ['Planned 2026', 'Funded Tutors', 'Long-term Impact'],
  },
]

const statusColor = { Active: 'teal', Expanding: 'amber', Periodic: 'indigo', Planned: 'muted' }

export default function Programs() {
  return (
    <>
      <section className="page-hero">
        <div className="ph-glow-centre" aria-hidden="true" />
        <div className="container ph-inner">
          <span className="section-label">What We Do</span>
          <h1>Our Programs</h1>
          <p>Six community-driven initiatives, each designed to make an individual stand on their own feet — not just receive help.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="programs-grid">
            {programs.map(p => (
              <div className={`prog-card prog-${p.color}`} key={p.id}>
                <div className="prog-card-top">
                  <div className={`prog-icon ${p.color}-icon`}>{p.icon}</div>
                  <div className="prog-meta">
                    <span className="prog-num">{p.id}</span>
                    <span className={`prog-status status-${statusColor[p.status]}`}>{p.status}</span>
                  </div>
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {p.highlight && (
                  <div className="prog-highlight">📍 {p.highlight}</div>
                )}
                <div className="prog-tags">
                  {p.tags.map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container impact-banner">
          <div>
            <div className="label-row"><span className="section-label">Impact Focus</span></div>
            <h2 className="section-heading">Education from grade 7 to undergraduate</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 560, fontSize: '0.95rem' }}>
              Every BSG programme is intentionally focused on this window — the years when
              students are most likely to drop out, and when the right guidance creates
              the most lasting change.
            </p>
          </div>
          <Link to="/join" className="btn-primary" style={{ flexShrink: 0, alignSelf: 'center' }}>
            Volunteer with BSG
          </Link>
        </div>
      </section>
    </>
  )
}
