import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { id: 'home',    label: 'Home' },
  { id: 'predict', label: 'Predictor' },
  { id: 'how',     label: 'How It Works' },
  { id: 'stats',   label: 'Stats' },
]

export default function Navbar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(id)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner container">
        <div className="nav-brand" onClick={() => scrollTo('home')}>
          <span className="brand-icon">🏏</span>
          <span className="brand-name">Cric<span className="brand-accent">Predict</span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.id}>
              <button
                className={`nav-link ${activeSection === l.id ? 'active' : ''}`}
                onClick={() => scrollTo(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="btn-gold nav-cta" onClick={() => scrollTo('predict')}>
          Predict Now
        </button>

        <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
