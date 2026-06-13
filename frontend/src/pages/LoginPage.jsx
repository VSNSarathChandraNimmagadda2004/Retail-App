import { useState } from 'react'
import { Link } from 'react-router-dom'

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('Login UI is ready for Spring Boot authentication wiring.')
  }

  return (
    <section className="container auth-layout">
      <div className="auth-copy">
        <span className="eyebrow">Welcome back</span>
        <h1>Login screen built for a smooth customer return journey.</h1>
        <p>
          Use this screen as the frontend entry point for JWT-based authentication once the
          backend auth service is connected.
        </p>

        <div className="auth-bullets">
          <span>Secure sign-in layout</span>
          <span>Responsive form card</span>
          <span>Backend-ready API hook point</span>
        </div>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-head">
          <h2>Sign in</h2>
          <p>Access customer ordering, tracking, and profile views.</p>
        </div>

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
            placeholder="Enter your password"
            required
          />
        </label>

        <button type="submit" className="primary-button auth-submit">
          Login
        </button>

        {status ? <p className="form-status">{status}</p> : null}

        <p className="auth-footnote">
          New here? <Link to="/register">Create your account</Link>
        </p>
      </form>
    </section>
  )
}