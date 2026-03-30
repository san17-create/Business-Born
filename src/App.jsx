import './App.css'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <h1>Business Born</h1>
          <p className="tagline">Your vision, brought to life.</p>
          <a href="#get-started" className="btn-primary">Get Started</a>
        </div>
      </header>

      <section className="features" id="get-started">
        <div className="container">
          <h2>Why Business Born?</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="icon">🚀</div>
              <h3>Launch Fast</h3>
              <p>Get your business up and running quickly with our streamlined tools and guidance.</p>
            </div>
            <div className="feature-card">
              <div className="icon">💡</div>
              <h3>Smart Solutions</h3>
              <p>Access intelligent solutions that adapt to your unique business needs and goals.</p>
            </div>
            <div className="feature-card">
              <div className="icon">📈</div>
              <h3>Grow With Confidence</h3>
              <p>Scale your business with confidence using our proven frameworks and support.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Business Born. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
