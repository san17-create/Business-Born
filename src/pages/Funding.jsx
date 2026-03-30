import './Funding.css'

export default function Funding() {
  const uses = [
    { icon: '📚', title: 'Financial Aid', desc: 'Supporting meritorious but financially constrained students in continuing their education.' },
    { icon: '📖', title: 'Books & Infrastructure', desc: 'Providing books and essential infrastructure to students who need them most.' },
    { icon: '🏆', title: 'Competition Prizes', desc: 'Prize money awarded to students who win BSG-organised academic competitions.' },
    { icon: '🚌', title: 'Volunteer Logistics', desc: 'Covering travel and logistical costs for our dedicated volunteers.' },
    { icon: '🏫', title: 'Service Expansion', desc: 'Establishing village libraries and placing permanent tutors in underserved communities.' },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="ph-glow" aria-hidden="true" />
        <div className="container ph-inner">
          <span className="section-label">Transparency</span>
          <h1>Funding Report</h1>
          <p>Every rupee is tracked, published, and accountable to the community.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="principle-block">
            <div className="pb-left">
              <span className="section-label">Core Principle</span>
              <h2>Save 1% of your income for the Nation.</h2>
              <p>
                We have set an ambitious agenda for the future. Coordinated contributions
                from all members remain a critical activity for BSG's success. This simple
                principle guides all our fundraising efforts.
              </p>
              <p>
                Financial data showing our standing is presented every quarter. All event
                expenditure is published after the day of the event.
              </p>
            </div>
            <div className="pb-right">
              <div className="pledge-card">
                <div className="pledge-pct">1<span>%</span></div>
                <p className="pledge-label">of your monthly income</p>
                <p className="pledge-sub">No amount is too small when used for a noble cause.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <div className="label-row"><span className="section-label">Allocation</span></div>
          <h2 className="section-heading">How Funds Are Used</h2>
          <div className="uses-list">
            {uses.map((u, i) => (
              <div className="use-item" key={i}>
                <div className="use-icon">{u.icon}</div>
                <div>
                  <h4>{u.title}</h4>
                  <p>{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="label-row"><span className="section-label">Contribute</span></div>
          <h2 className="section-heading">Bank Details</h2>
          <p className="bank-intro">
            Transfer your contribution directly to the BSG account. All transactions are
            recorded and reported quarterly.
          </p>
          <div className="bank-card">
            <div className="bank-card-header">
              <span>ICICI Bank</span>
              <span className="bank-badge">Verified Account</span>
            </div>
            <div className="bank-rows">
              {[
                ['Account Name', 'BORN TO SERVE GROUP (BSG)'],
                ['Account Number', '059805005001'],
                ['Branch', 'Hyderabad – Mindspace'],
                ['IFSC Code', 'ICIC0000598'],
                ['Bank', 'ICICI Bank'],
              ].map(([label, value]) => (
                <div className="bank-row" key={label}>
                  <span className="bank-label">{label}</span>
                  <span className="bank-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
