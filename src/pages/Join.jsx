import './Join.css'

export default function Join() {
  return (
    <>
      <section className="page-hero green">
        <div className="container">
          <h1>Join BSG</h1>
          <p>Membership is open to anyone who shares our mission.</p>
        </div>
      </section>

      <section className="section">
        <div className="container join-layout">

          <div className="join-info">
            <h2 className="section-title">Membership Information</h2>
            <p>
              Any person above the age of 18 years is welcome to become a member of Born
              to Serve Group. We welcome individuals who genuinely wish to contribute to
              our objectives.
            </p>

            <h3 className="sub-title">Areas to Volunteer</h3>
            <div className="volunteer-tags">
              <span>Trainings</span>
              <span>Mentoring</span>
              <span>Fund Raising</span>
              <span>Career Talks</span>
              <span>Survey</span>
            </div>

            <h3 className="sub-title">How to Apply</h3>
            <p>
              Send an email to{' '}
              <a href="mailto:rajachowdari@gmail.com" className="email-link">
                rajachowdari@gmail.com
              </a>{' '}
              with a CC to{' '}
              <a href="mailto:borntoservebsbc@gmail.com" className="email-link">
                borntoservebsbc@gmail.com
              </a>
            </p>

            <div className="required-info">
              <h4>Include the following in your email:</h4>
              <ol>
                <li>Full Name</li>
                <li>Company / College</li>
                <li>Permanent Address</li>
                <li>Mobile Number</li>
                <li>Email Address</li>
                <li>Why you would like to join BSG</li>
                <li>How you heard about BSG</li>
                <li>Areas you would like to volunteer</li>
              </ol>
            </div>
          </div>

          <div className="join-side">
            <div className="join-card">
              <h3>Ready to join?</h3>
              <p>Click below to open your email client with the recipient already filled in.</p>
              <a
                href="mailto:rajachowdari@gmail.com?cc=borntoservebsbc@gmail.com&subject=BSG%20Membership%20Application"
                className="btn-email"
              >
                ✉ Send Membership Email
              </a>
            </div>

            <div className="motto-card">
              <p className="motto-text">
                "Teaching people how to fish is better than giving them fish."
              </p>
              <p className="motto-credit">— The BSG Principle</p>
            </div>
          </div>

        </div>
      </section>
    </>
  )
}
