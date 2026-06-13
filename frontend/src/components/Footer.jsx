import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/menu', label: 'Customer menu' },
  { to: '/orders', label: 'Order tracking' },
  { to: '/admin', label: 'Retailer dashboard' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">ABC Food Zone Platform</div>
          <p>
            A real-time retail food ordering interface for customers and retailer admins, covering
            menu browsing, cart checkout, inventory, offers, payment status, and order alerts.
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
          <p>Customer ordering and retailer operations with role-based navigation.</p>
        </div>
      </div>
    </footer>
  )
}
