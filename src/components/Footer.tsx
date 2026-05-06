import '../styles/footer.css'

function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img
              src="/images/logo.png"
              alt=""
              height="44"
              width="auto"
            />
            <span className="footer-brand-name">Delfin</span>
          </div>

          <p className="footer-tagline">Your intelligent study companion.</p>

          <a href="#features" className="btn-primary">Get Started</a>

          <nav aria-label="Footer navigation">
            <ul className="footer-nav">
              <li><a href="#meet-delfin">About</a></li>
              <li><a href="#privacy">Privacy</a></li>
              <li><a href="mailto:hello@delfin.app">Contact</a></li>
            </ul>
          </nav>

          <p className="footer-copy">© 2025 Delfin. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
