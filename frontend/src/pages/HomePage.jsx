import { Link } from 'react-router-dom'

const stats = [
  { value: '120+', label: 'menu items' },
  { value: '24/7', label: 'ordering access' },
  { value: '99.9%', label: 'UI uptime target' },
]

const highlights = [
  {
    title: 'Fast browse flow',
    description: 'Feature cards, category chips, and search-ready layouts for food discovery.',
  },
  {
    title: 'Account-ready entry points',
    description: 'Clear login and registration screens with a polished onboarding flow.',
  },
  {
    title: 'Enterprise presentation',
    description: 'Dark dashboard styling, orange accents, and responsive structure for demos.',
  },
]

const modules = [
  'Featured foods',
  'Popular items',
  'Category filters',
  'Promo banners',
  'Secure sign in',
  'New user registration',
]

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-section container">
        <div className="hero-copy">
          <span className="eyebrow">Frontend team 1 scope</span>
          <h1>Retail Food Ordering System frontend with a premium dark dashboard feel.</h1>
          <p>
            This build focuses on the first-person frontend surface: a responsive homepage,
            login screen, registration screen, and a shared navigation shell that looks ready
            for a Spring Boot backend.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-button">
              Create account
            </Link>
            <Link to="/login" className="secondary-button">
              Open login
            </Link>
          </div>

          <div className="stats-row">
            {stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-panel visual-panel-main">
            <div className="visual-panel-topline">
              <span>Today&apos;s order mix</span>
              <span className="status-pill">Live preview</span>
            </div>

            <div className="order-card">
              <div>
                <h2>Signature combo</h2>
                <p>Spicy burger, loaded fries, and chilled soda.</p>
              </div>
              <strong>$18.90</strong>
            </div>

            <div className="mini-grid">
              <article>
                <span>Category</span>
                <strong>Burgers</strong>
              </article>
              <article>
                <span>Coupon</span>
                <strong>RF15</strong>
              </article>
              <article>
                <span>ETA</span>
                <strong>28 min</strong>
              </article>
              <article>
                <span>Rating</span>
                <strong>4.8/5</strong>
              </article>
            </div>
          </div>

          <div className="visual-panel visual-panel-side">
            <h2>Why this layout works</h2>
            <ul className="feature-list">
              {highlights.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-heading">
          <span className="eyebrow">Homepage modules</span>
          <h2>Everything the first frontend teammate owns, organized into one polished shell.</h2>
        </div>

        <div className="module-grid">
          {modules.map((module) => (
            <article key={module} className="module-card">
              <span className="module-dot" />
              <h3>{module}</h3>
              <p>Responsive, reusable, and visually consistent with the retail brand theme.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-block split-panel">
        <div>
          <span className="eyebrow">User journey</span>
          <h2>A clear frontend path from discovery to account creation.</h2>
          <p>
            The home page presents the product, while the login and registration pages handle
            the onboarding experience. That gives the backend team a clean API target later.
          </p>
        </div>

        <div className="journey-card">
          <div>
            <strong>1</strong>
            <span>Browse the hero and feature cards</span>
          </div>
          <div>
            <strong>2</strong>
            <span>Use the navbar to sign in or create an account</span>
          </div>
          <div>
            <strong>3</strong>
            <span>Extend this shell into the menu, cart, and checkout pages</span>
          </div>
        </div>
      </section>
    </div>
  )
}