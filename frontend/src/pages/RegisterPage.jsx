import { useState } from 'react'
import { Link } from 'react-router-dom'

export function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Customer',
  })
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('Registration UI is prepared for backend sign-up integration.')
  }

  return (
    <section className="container auth-layout register-layout">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-head">
          <h2>Create account</h2>
          <p>Set up the customer entry point for the retail ordering platform.</p>
        </div>

        <label>
          Full name
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Your full name"
            required
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="name@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="Create a password"
            required
          />
        </label>

        <label>
          Role
          <select
            value={form.role}
            onChange={(event) => setForm({ ...form, role: event.target.value })}
          >
            <option>Customer</option>
            <option>Admin</option>
            <option>Supplier</option>
            <option>Delivery Partner</option>
          </select>
        </label>

        <button type="submit" className="primary-button auth-submit">
          Register
        </button>

        {status ? <p className="form-status">{status}</p> : null}

        <p className="auth-footnote">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </form>

      <div className="auth-copy auth-copy-side">
        <span className="eyebrow">Join the platform</span>
        <h1>A clean registration experience for customers and admin roles.</h1>
        <p>
          The layout keeps the account creation flow focused while still matching the enterprise
          dashboard styling used across the frontend.
        </p>

        <div className="auth-bullets">
          <span>Role-aware onboarding</span>
          <span>Reusable form styling</span>
          <span>Ready for API submission</span>
        </div>
      </div>
    </section>
  )
}