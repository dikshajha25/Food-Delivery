import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const { totalItems } = useCart()

  return (
    <nav className="top-nav">
      <div className="container nav-inner">
        <Link to="/" className="brand-link">
          Foodota
        </Link>

        <div className="nav-links-wrap">
          <Link to="/menu">Menu</Link>

          <Link to="/cart" className="cart-link">
            🛒 Cart
            {totalItems > 0 && (
              <span className="cart-count">
                {totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/orders">Orders</Link>
              <Link to="/profile">Profile</Link>
              {user?.role === 'admin' && (
                <>
                  <Link to="/admin">Admin Orders</Link>
                  <Link to="/admin/payments">Payments</Link>
                </>
              )}
              <button onClick={logout} className="nav-text-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}

          <Link to="/menu" className="nav-highlight-btn">Restaurant Search</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar