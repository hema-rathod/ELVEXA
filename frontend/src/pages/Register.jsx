import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import '../components/Auth.css'

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })

    setError('')
    setSuccess(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError('Please complete all the fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (form.password.length < 8) {
      setError('Your password must contain at least 8 characters.')
      return
    }

    if (form.password.length > 128) {
      setError('Your password must not exceed 128 characters.')
      return
    }

    if (
      !/[A-Z]/.test(form.password) ||
      !/[a-z]/.test(form.password) ||
      !/[0-9]/.test(form.password)
    ) {
      setError('Include uppercase, lowercase and numeric characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      await api.post('/auth/register', {
        full_name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      })

      setSuccess(true)

      setForm({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      })

    } catch (err) {
      setError(
        err.message || 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <section className="auth-card">

        <div className="auth-brand">
          <Link to="/" className="auth-logo">
            <span className="auth-logo-symbol">E</span>
            ELVEXA<span>.</span>
          </Link>

          <span className="auth-tagline">
            YOUR DIGITAL SAFETY COMPANION
          </span>
        </div>

        <div className="auth-heading">
          <span className="auth-eyebrow">
            JOIN THE ELVEXA COMMUNITY
          </span>

          <h1>
            Create your <span>account.</span>
          </h1>

          <p>
            Start your journey towards a smarter and safer digital world.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          <div className="auth-field">
            <label htmlFor="register-name">Full Name</label>

            <input
              id="register-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              disabled={loading}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Email Address</label>

            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              disabled={loading}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">Password</label>

            <div className="auth-password-wrapper">
              <input
                id="register-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <small className="auth-hint">
              Minimum 8 characters, including uppercase, lowercase and a number.
            </small>
          </div>

          <div className="auth-field">
            <label htmlFor="register-confirm">
              Confirm Password
            </label>

            <div className="auth-password-wrapper">
              <input
                id="register-confirm"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                disabled={loading}
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="auth-success" role="status">
              Your account has been created successfully! 🎉
              <br />
              Your details are securely saved in ELVEXA.
              <br />
              <Link to="/login">Sign in to your account →</Link>
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <span>→</span>}
          </button>

        </form>

        <div className="auth-divider">
          <span>ALREADY A MEMBER?</span>
        </div>

        <p className="auth-switch">
          Have an account? <Link to="/login">Sign in</Link>
        </p>

        <p className="auth-footer">
          ✦ Your journey towards digital awareness starts here.
        </p>

      </section>
    </main>
  )
}

export default Register