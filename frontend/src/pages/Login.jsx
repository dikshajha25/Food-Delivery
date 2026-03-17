import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const navigate = useNavigate()
  const { login, loginAsAdmin } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const handleDemoLogin = () => {
    setIsLoading(true)
    
    const demoUser = {
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'customer',
      token: 'demo-token-123'
    }
    
    localStorage.setItem('demoUser', JSON.stringify(demoUser))
    login(demoUser)
    
    setTimeout(() => {
      setIsLoading(false)
      navigate('/')
    }, 500)
  }

  const handleAdminLogin = () => {
    setIsLoading(true)
    
    loginAsAdmin()
    
    setTimeout(() => {
      setIsLoading(false)
      navigate('/admin')
    }, 500)
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{
        maxWidth: '400px',
        margin: '0 auto',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        border: '1px solid #ddd'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Login</h1>
        
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ color: '#666', marginBottom: '1rem', textAlign: 'center' }}>For demo purposes, choose login type:</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={handleDemoLogin}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: isLoading ? '#6c757d' : '#e74c3c',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? 'Logging in...' : '👤 Customer Login'}
            </button>
            
            <button
              onClick={handleAdminLogin}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: isLoading ? '#6c757d' : '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? 'Logging in...' : '⚙️ Admin Login'}
            </button>
          </div>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#666' }}>
            Don't have an account? <Link to="/signup" style={{ color: '#e74c3c' }}>Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login