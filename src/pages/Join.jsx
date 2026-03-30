import './Join.css'

const fields = [
  'Full Name',
  'Company / College',
  'Permanent Address',
  'Mobile Number',
  'Email Address',
  'Why you would like to join BSG',
  'How you heard about BSG',
  'Areas you would like to volunteer',
]

const areas = ['Trainings', 'Mentoring', 'Fund Raising', 'Career Talks', 'Survey']

export default function Join() {
  return (
    <>
      <section className="page-hero">
        <div className="ph-glow-left" aria-hidden="true" />
        <div className="container ph-inner">
          <span className="section-label">Membership</span>
          <h1>Join BSG</h1>
          <p>Open to anyone above 18 who shares our mission of empowering India through education.</p>
        </div>
      </section>

      <section className="section">
        <div className="container join-layout">
          <div className="join-main">
            <div className="label-row"><span className="section-label">Volunteer Areas</span></div>
            <h2 className="section-heading">What you can do</h2>
            <div className="area-tags">
              {areas.map(a => <span key={a} className="area-tag">{a}</span>)}
            </div>

            <div className="join-divider" />

            <div className="label-row"><span className="section-label">Application</span></div>
            <h2 className="section-heading">How to Apply</h2>
            <p className="apply-text">
              Send an email to{' '}
              <a href="mailto:rajachowdari@gmail.com" className="link">rajachowdari@gmail.com</a>
              {' '}with a CC to{' '}
              <a href="mailto:borntoservebsbc@gmail.com" className="link">borntoservebsbc@gmail.com</a>
            </p>

            <div className="fields-card">
              <p className="fields-title">Include the following details in your email:</p>
              <ol className="fields-list">
                {fields.map((f, i) => (
                  <li key={i}>
                    <span className="field-num">{String(i + 1).padStart(2, '0')}</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="join-side">
            <div className="apply-card">
              <div className="apply-card-top">
                <span className="apply-icon">✉</span>
                <h3>Ready to apply?</h3>
              </div>
              <p>Click the button below — your email client will open with the recipient pre-filled.</p>
              <a
                href="mailto:rajachowdari@gmail.com?cc=borntoservebsbc@gmail.com&subject=BSG%20Membership%20Application"
                className="btn-apply"
              >
                Send Application Email
              </a>
            </div>

            <div className="info-card">
              <h4>Eligibility</h4>
              <p>Any person who has attained the age of 18 years and wishes to meet the objectives of BSG is welcome to apply.</p>
            </div>

            <div className="quote-card">
              <p>"Teaching people how to fish is better than giving them fish."</p>
              <span>— The BSG Principle</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
