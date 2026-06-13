import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getInventory, getOffers, getProducts, getSessionUser, isAuthenticated, listCart } from '../api'

const services = [
  ['Product service', 'Catalog management for pizza, drinks, bread, and add-on items.'],
  ['Order service', 'Order placement, tracking, history, queue handling, and re-order flow.'],
  ['Inventory service', 'Stock availability, auto-update on confirmation, and refill alerts.'],
  ['Payment service', 'Bill calculation, discount application, dummy QR, and timeout handling.'],
  ['Notification service', 'Order confirmations, status updates, and operational alerts.'],
]

const coverage = [
  ['Customer', 'Browse menu, add to cart, place orders, track status, reorder quickly.'],
  ['Supplier/Admin', 'Manage inventory, fulfill queue, configure scheduled promotions.'],
  ['Security', 'Secure login, authenticated APIs, role-aware supplier controls.'],
]

export function HomePage() {
  const [products, setProducts] = useState([])
  const [offers, setOffers] = useState([])
  const [inventory, setInventory] = useState([])
  const [cartCount, setCartCount] = useState(0)
  const signedIn = isAuthenticated()
  const userName = getSessionUser()

  useEffect(() => {
    let mounted = true
    getProducts()
      .then((data) => mounted && setProducts(Array.isArray(data) ? data : []))
      .catch(() => {})
    getOffers()
      .then((data) => mounted && setOffers(Array.isArray(data) ? data : []))
      .catch(() => {})
    getInventory()
      .then((data) => mounted && setInventory(Array.isArray(data) ? data : []))
      .catch(() => {})
    listCart()
      .then((items) => mounted && setCartCount(Array.isArray(items) ? items.length : 0))
      .catch(() => mounted && setCartCount(0))
    return () => {
      mounted = false
    }
  }, [])

  const lowStock = inventory.filter((item) => Number(item.quantity || 0) <= 10).length

  return (
    <div className="container page-stack">
      <section className="page-hero">
        <div>
          <span className="eyebrow">Smart retail food ordering</span>
          <h1>ABC Food Zone, designed like a real retail platform.</h1>
          <p>
            A scalable customer and supplier experience for browsing food, managing inventory,
            processing orders, applying offers, and tracking payments without the student-project
            clutter.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="primary-button">
              Browse menu
            </Link>
            <Link to="/admin" className="secondary-button">
              View admin dashboard
            </Link>
          </div>
        </div>

        <div className="hero-metric-strip">
          <div>
            <strong>{products.length}</strong>
            <span>Catalog items</span>
          </div>
          <div>
            <strong>{offers.length}</strong>
            <span>Configured offers</span>
          </div>
          <div>
            <strong>{lowStock}</strong>
            <span>Refill alerts</span>
          </div>
        </div>
      </section>

      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Platform status</span>
          <h1>{signedIn ? `Welcome, ${userName || 'customer'}` : 'Customer journey is ready.'}</h1>
          <p>
            The first-screen experience now explains what the platform does, while each navigation
            item opens a focused page for a clean walkthrough.
          </p>
          <div className="stats-row">
            <article className="stat-card">
              <strong>{cartCount}</strong>
              <span>Cart records</span>
            </article>
            <article className="stat-card">
              <strong>2m</strong>
              <span>Payment timeout demo</span>
            </article>
            <article className="stat-card">
              <strong>5</strong>
              <span>Service modules</span>
            </article>
          </div>
        </div>

        <aside className="visual-panel">
          <div className="visual-panel-topline">
            <span>Demo flow</span>
            <span className="status-pill success">Ready</span>
          </div>
          <div className="order-card">
            <div>
              <h2>Menu to fulfillment</h2>
              <p>Browse, cart, pay, queue, inventory update, and notify.</p>
            </div>
            <strong>01</strong>
          </div>
          <div className="mini-grid">
            <article>
              <span>API style</span>
              <strong>REST</strong>
            </article>
            <article>
              <span>Database run</span>
              <strong>H2 demo</strong>
            </article>
            <article>
              <span>Auth</span>
              <strong>Basic role flow</strong>
            </article>
            <article>
              <span>Docs</span>
              <strong>Swagger ready</strong>
            </article>
          </div>
        </aside>
      </section>

      <section className="section-block">
        <div className="section-heading row-heading">
          <div>
            <span className="eyebrow">Microservices view</span>
            <h2>Service architecture coverage</h2>
          </div>
          <p>Clear modules for the judging walkthrough.</p>
        </div>
        <div className="module-grid">
          {services.map(([title, text]) => (
            <article className="module-card" key={title}>
              <span className="status-pill">{title}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <span className="eyebrow">Feature completeness</span>
          <h2>Pages aligned to the use case</h2>
        </div>
        <div className="alert-grid">
          {coverage.map(([title, text]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
