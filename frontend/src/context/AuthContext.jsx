import { createContext, useContext, useReducer, useEffect } from 'react'

const AuthContext = createContext()

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true }
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    loading: true
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    const demoUser = localStorage.getItem('demoUser')
    
    if (token || demoUser) {
      // For demo purposes, create a dummy user
      const userData = demoUser ? JSON.parse(demoUser) : { name: 'Demo User', email: 'demo@example.com' }
      dispatch({ type: 'LOGIN', payload: userData })
    }
    dispatch({ type: 'SET_LOADING', payload: false })
  }, [])

  const login = (userData) => {
    localStorage.setItem('token', userData.token)
    dispatch({ type: 'LOGIN', payload: userData })
  }

  const loginAsAdmin = () => {
    const adminUser = {
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      token: 'admin-token-123'
    }
    localStorage.setItem('demoUser', JSON.stringify(adminUser))
    dispatch({ type: 'LOGIN', payload: adminUser })
  }

  const logout = () => {
    localStorage.removeItem('token')
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout, loginAsAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}