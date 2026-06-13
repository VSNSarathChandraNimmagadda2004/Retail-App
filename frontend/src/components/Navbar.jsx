import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { clearCredentials, getSessionUser, isAdmin, isAuthenticated } from '../api'

const customerLinks = [
  { to: '/menu', label: 'Menu' },
  { to: '/cart', label: 'Cart' },
  { to: '/orders', label: 'Orders' },
]

const adminLinks = [
  { to: '/admin', label: 'Admin' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const signedIn = isAuthenticated()
  const admin = isAdmin()
  const username = getSessionUser()
  const links = signedIn ? (admin ? adminLinks : customerLinks) : []

  function handleSignOut() {
    clearCredentials()
    setOpen(false)
    navigate('/login')
  }

  return (
    <header className="site-header">
      <div className="header-glow header-glow-left" />
      <div className="header-glow header-glow-right" />
      <div className="site-nav container">
        <Link to={signedIn ? (admin ? '/admin' : '/menu') : '/login'} className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">RF</span>
          <span>
            <strong>ABC Food Zone</strong>
              <small>{admin ? 'Retailer console' : 'Online ordering'}</small>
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
          {signedIn ? (
            <>
              <span className="account-chip">
                <span className="account-dot" />
                {admin ? 'Admin' : username || 'Customer'}
              </span>
              <button type="button" className="ghost-button" onClick={handleSignOut}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="ghost-button">
                Sign in
              </Link>
              <Link to="/register" className="primary-button">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
