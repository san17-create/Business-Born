import './Funding.css'

export default function Funding() {
  return (
    <>
      <section className="page-hero green">
        <div className="container">
          <h1>Funding Report</h1>
          <p>Transparent, accountable, and community-driven.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          <div className="funding-intro">
            <h2 className="section-title">Our Funding Principle</h2>
            <p>
              We have set an ambitious agenda for the future and believe that coordinated
              efforts of all members will take us through to achievement of our objectives.
              In order to execute projects locally and support them financially, efficient
              fundraising remains a critical activity for the success of BSG.
            </p>
            <div className="principle-highlight">
              <span className="ph-icon">💡</span>
              <p>
                <strong>Save 1% of your income for the Nation.</strong><br />
                This simple principle guides all our fundraising efforts.
              </p>
            </div>
          </div>

          <h2 className="section-title">How Funds Are Used</h2>
          <ul className="fund-use-list">
            <li>
              <span className="fi">📚</span>
              <div>
                <strong>Financial Aid to Meritorious Students</strong>
                <p>Supporting poor but deserving students in continuing their education.</p>
              </div>
            </li>
            <li>
              <span className="fi">📖</span>
              <div>
                <strong>Books & Infrastructure</strong>
                <p>Providing books and other needed infrastructure for students.</p>
              </div>
            </li>
            <li>
              <span className="fi">🏆</span>
              <div>
                <strong>Prize Money</strong>
                <p>Awarded to students who win Born to Serve competitions.</p>
              </div>
            </li>
            <li>
              <span className="fi">🚌</span>
              <div>
                <strong>Volunteer Logistics</strong>
                <p>Travelling and other logistical costs for our volunteers.</p>
              </div>
            </li>
            <li>
              <span className="fi">🏫</span>
              <div>
                <strong>Service Expansion</strong>
                <p>Setting up village libraries and providing permanent tutors for students.</p>
              </div>
            </li>
          </ul>

          <h2 className="section-title">Transparency Commitment</h2>
          <p>
            The amount of money spent for each event will be published after the day of
            the event. Financial data showing where we stand will be presented every
            quarter. All members of Born to Serve are encouraged to follow this principle
            and contribute accordingly.
          </p>

          <div className="bank-card">
            <h3>Bank Details for Contributions</h3>
            <div className="bank-details">
              <div className="bank-row">
                <span className="bank-label">Account Name</span>
                <span className="bank-value">BORN TO SERVE GROUP (BSG)</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Account Number</span>
                <span className="bank-value">059805005001</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Branch</span>
                <span className="bank-value">Hyderabad – Mindspace</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">IFSC Code</span>
                <span className="bank-value">ICIC0000598</span>
              </div>
              <div className="bank-row">
                <span className="bank-label">Bank</span>
                <span className="bank-value">ICICI Bank</span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
