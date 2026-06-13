import { useState } from 'react'
import { Link } from 'react-router-dom'

export function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('Your account details are ready to use for sign-in once registration is connected.')
  }

  return (
    <section className="container auth-layout register-layout">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-head">
          <h2>Create account</h2>
          <p>Create your account so shopping, cart, and checkout stay connected.</p>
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
        <h1>Create a customer account and move straight into the catalog.</h1>
        <p>Admin access is managed separately by the retailer.</p>

        <div className="auth-bullets">
          <span>Clear form layout</span>
          <span>Short onboarding</span>
          <span>Customer checkout</span>
        </div>
      </div>
    </section>
  )
}
