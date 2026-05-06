import { useState } from 'react'
import '../styles/navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  const toggleMenu = () => {
    setIsOpen((prev) => !prev)
  }

  return (
    <header>
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner">
          <a href="#hero" className="navbar-logo" aria-label="Delfin home">
            <img src="/images/logo.png" alt="" height="52" width="auto" />
            <span className="navbar-brand-name">Delfin</span>
          </a>

          <button
            className="hamburger"
            onClick={toggleMenu}
            aria-expanded={isOpen ? "true" : "false"}
            aria-label="Toggle navigation"
            aria-controls="nav-links"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <ul
            id="nav-links"
            className={`nav-links${isOpen ? ' nav-open' : ''}`}
            role="list"
          >
            <li><a href="#hero" onClick={handleLinkClick}>Home</a></li>
            <li><a href="#features" onClick={handleLinkClick}>Features</a></li>
            <li><a href="#privacy" onClick={handleLinkClick}>Privacy</a></li>
            <li><a href="#roadmap" onClick={handleLinkClick}>Roadmap</a></li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
