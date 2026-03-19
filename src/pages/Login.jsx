import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { login, loginAsAdmin } = useAuth()

  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [form, setForm] = useState({ email: 'demo@example.com', password: '123456' })

  const completeLogin = (userData, targetRoute) => {
    if (rememberMe) {
      localStorage.setItem('rememberLogin', 'true')
    } else {
      localStorage.removeItem('rememberLogin')
    }

    login(userData)
    window.dispatchEvent(new CustomEvent('app-toast', { detail: { type: 'success', message: `Welcome back, ${userData.name}` } }))

    setTimeout(() => {
      setIsLoading(false)
      navigate(targetRoute)
    }, 420)
  }

  const handleCustomerLogin = (event) => {
    event.preventDefault()
    setIsLoading(true)

    const demoUser = {
      name: 'Demo User',
      email: form.email,
      phone: '+91 98765 43210',
      role: 'customer',
      token: 'demo-token-123'
    }

    localStorage.setItem('demoUser', JSON.stringify(demoUser))
    completeLogin(demoUser, '/')
  }

  const handleAdminLogin = () => {
    setIsLoading(true)
    loginAsAdmin()

    setTimeout(() => {
      setIsLoading(false)
      navigate('/admin')
    }, 420)
  }

  return (
    <section className="auth-page">
      <div className="auth-backdrop" aria-hidden="true" />
      <div className="auth-card">
        <p className="auth-kicker">WELCOME BACK</p>
        <h1>Login to Foodota</h1>
        <p className="auth-subtext">Order faster, track deliveries, and save your favorite meals.</p>

        <form className="auth-form" onSubmit={handleCustomerLogin}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            required
          />

          <label htmlFor="password">Password</label>
          <div className="password-wrap">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="auth-row">
            <label className="remember-wrap">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              Remember Me
            </label>
            <button type="button" className="auth-link-btn">Forgot Password?</button>
          </div>

          <button type="submit" className="primary-auth-btn" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>

          <button
            type="button"
            className="google-auth-btn"
            onClick={() => window.dispatchEvent(new CustomEvent('app-toast', { detail: { type: 'info', message: 'Google login coming soon' } }))}
          >
            Continue with Google
          </button>

          <button type="button" className="secondary-auth-btn" onClick={handleAdminLogin} disabled={isLoading}>
            Login as Admin
          </button>
        </form>

        <p className="auth-foot-note">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default Login
