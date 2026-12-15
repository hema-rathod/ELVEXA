import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import '../components/Auth.css'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      setMessage('')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      setMessage('')
      return
    }

    setError('')
    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/auth/login', {
        email: email.trim().toLowerCase(),
        password,
      })

      if (!response.access_token) {
        throw new Error('Authentication token was not received.')
      }

      // Clear any previous login session.
      localStorage.removeItem('elvexa_token')
      sessionStorage.removeItem('elvexa_token')

      // Remember Me controls where the token is stored.
      if (rememberMe) {
        localStorage.setItem(
          'elvexa_token',
          response.access_token
        )
      } else {
        sessionStorage.setItem(
          'elvexa_token',
          response.access_token
        )
      }

      setMessage('Login successful! Redirecting...')

      navigate('/dashboard')

    } catch (err) {
      setError(
        err.message || 'Unable to sign in. Please try again.'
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
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h1>Good to see <span>you.</span></h1>
          <p>
            Sign in and continue your digital safety journey.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="auth-field">
            <label htmlFor="login-email">Email Address</label>

            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setError('')
                setMessage('')
              }}
              disabled={loading}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>

            <div className="auth-password-wrapper">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                  setMessage('')
                }}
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
          </div>

          <div className="auth-options">
            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                disabled={loading}
              />

              <span>Remember me</span>
            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={() => {
                setMessage(
                  'Password recovery is not available yet.'
                )
                setError('')
              }}
              disabled={loading}
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {message && (
            <div className="auth-success">
              {message}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
            {!loading && <span>→</span>}
          </button>

        </form>

        <div className="auth-divider">
          <span>NEW TO ELVEXA?</span>
        </div>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>

        <p className="auth-footer">
          ✦ Think smart. Browse safe. Stay protected.
        </p>

      </section>
    </main>
  )
}

export default Login