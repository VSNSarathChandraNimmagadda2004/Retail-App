import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Login' },
  { to: '/register', label: 'Register' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-glow header-glow-left" />
      <div className="header-glow header-glow-right" />
      <div className="site-nav container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">RF</span>
          <span>
            <strong>Retail Food</strong>
            <small>Ordering System</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/login" className="ghost-button">
            Sign in
          </Link>
          <Link to="/register" className="primary-button">
            Get started
          </Link>
        </div>
      </div>
    </header>
  )
}