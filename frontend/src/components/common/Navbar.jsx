import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const { totalItems } = useCart()

  return (
    <nav style={{ padding: '1rem', backgroundColor: '#f8f9fa', borderBottom: '1px solid #dee2e6' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none', color: '#333' }}>
          FoodDelivery
        </Link>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/menu" style={{ textDecoration: 'none', color: '#333' }}>Menu</Link>
          
          <Link to="/cart" style={{ 
            textDecoration: 'none', 
            color: '#333',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}>
            🛒 Cart
            {totalItems > 0 && (
              <span style={{
                backgroundColor: '#e74c3c',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>
                {totalItems}
              </span>
            )}
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/orders" style={{ textDecoration: 'none', color: '#333' }}>Orders</Link>
              <Link to="/profile" style={{ textDecoration: 'none', color: '#333' }}>Profile</Link>
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin" style={{ textDecoration: 'none', color: '#333' }}>Orders</Link>
                  <Link to="/admin/payments" style={{ textDecoration: 'none', color: '#333' }}>Payments</Link>
                </>
              )}
              <button onClick={logout} style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: 'none', color: '#333' }}>Login</Link>
              <Link to="/signup" style={{ textDecoration: 'none', color: '#333' }}>Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar