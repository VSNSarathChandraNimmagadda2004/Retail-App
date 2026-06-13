import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Login' },
  { to: '/register', label: 'Register' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">Retail Food Ordering System</div>
          <p>
            A modern frontend foundation for a scalable food ordering platform
            with customer onboarding, ordering flows, and an enterprise dashboard
            feel.
          </p>
        </div>

        <div>
          <h2>Navigate</h2>
          <div className="footer-links">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2>Built for</h2>
          <p>Frontend teammate 1: layout, nav, home, login, and registration UI.</p>
        </div>
      </div>
    </footer>
  )
}