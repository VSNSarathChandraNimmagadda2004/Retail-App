import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchCurrentUser, saveCredentials, saveSessionProfile } from '../api'

export function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const username = form.username.trim()
    const password = form.password || ''
    setBusy(true)
    setStatus('Signing you in...')
    try {
      saveCredentials(username, password)
      const profile = await fetchCurrentUser()
      saveSessionProfile(profile)
      setStatus(`Signed in as ${profile.username}`)
      navigate(profile.roles?.includes('ROLE_ADMIN') ? '/admin' : '/menu', { replace: true })
    } catch (e) {
      setStatus('Sign-in failed: ' + e.message)
    }
    setBusy(false)
  }

  return (
    <section className="container auth-layout">
      <div className="auth-copy">
        <span className="eyebrow">Welcome back</span>
        <h1>Sign in to your ABC Food Zone account.</h1>
        <p>
          Customers go to food ordering. Retail admins go to the inventory, offers, and order
          operations console.
        </p>

        <div className="auth-bullets">
          <span>Customer: customer / customerpass</span>
          <span>Admin: admin / adminpass</span>
        </div>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-card-head">
          <h2>Sign in</h2>
          <p>Use your account credentials to unlock the shopping experience.</p>
        </div>

        <label>
          Username
          <input
            type="text"
            value={form.username}
            onChange={(event) => setForm({ ...form, username: event.target.value })}
            placeholder="customer or admin"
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
          {busy ? 'Signing in...' : 'Sign in'}
        </button>

        {status ? <p className="form-status">{status}</p> : null}
        <p className="auth-footnote">Use customer credentials for shopping or admin credentials for retailer pages.</p>
      </form>
    </section>
  )
}
