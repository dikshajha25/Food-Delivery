import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()

  const orders = useMemo(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    return savedOrders.slice(-5).reverse()
  }, [])

  const addresses = useMemo(() => {
    if (!orders.length) {
      return [
        {
          label: 'Home',
          line: '221B Baker Street, London',
          contact: '+44 98765 43210'
        }
      ]
    }

    const unique = new Map()
    orders.forEach((order) => {
      const key = `${order.address.street}-${order.address.city}-${order.address.pincode}`
      if (!unique.has(key)) {
        unique.set(key, {
          label: 'Saved Address',
          line: `${order.address.street}, ${order.address.city} ${order.address.pincode}`,
          contact: order.address.phone
        })
      }
    })

    return Array.from(unique.values()).slice(0, 3)
  }, [orders])

  return (
    <div className="container profile-page">
      <div className="profile-top-bar">
        <div>
          <h1>My Dashboard</h1>
          <p>Manage account, addresses, and your recent orders.</p>
        </div>
        <button type="button" className="edit-profile-btn">Edit Profile</button>
      </div>

      <div className="profile-grid-layout">
        <section className="profile-card user-info-card">
          <h2>👤 User Info</h2>
          <div className="profile-info-list">
            <p><strong>Name:</strong> {user?.name || 'Demo User'}</p>
            <p><strong>Email:</strong> {user?.email || 'demo@example.com'}</p>
            <p><strong>Phone:</strong> {user?.phone || '+91 98765 43210'}</p>
          </div>
        </section>

        <section className="profile-card">
          <h2>📍 Saved Addresses</h2>
          <div className="saved-address-list">
            {addresses.map((address, index) => (
              <article key={`${address.line}-${index}`} className="saved-address-card">
                <h3>{address.label}</h3>
                <p>{address.line}</p>
                <span>{address.contact}</span>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="profile-card profile-orders-card">
        <div className="profile-orders-head">
          <h2>🧾 Order History</h2>
          <Link to="/orders">View All</Link>
        </div>

        {!orders.length ? (
          <div className="order-empty-state">
            <p>No recent orders yet.</p>
            <Link to="/menu" className="menu-clear-filter-btn">Explore Menu</Link>
          </div>
        ) : (
          <div className="profile-order-list">
            {orders.map((order) => (
              <article key={order.id} className="profile-order-card">
                <div className="profile-order-header">
                  <h3>Order #{order.id}</h3>
                  <span className={`order-status-pill ${order.orderStatus?.toLowerCase().includes('deliver') ? 'delivered' : 'pending'}`}>
                    {order.orderStatus || 'Pending'}
                  </span>
                </div>
                <p className="profile-order-items">
                  {order.items.map((item) => `${item.name} x${item.quantity}`).join(', ')}
                </p>
                <p className="profile-order-total">Total: ${order.totalAmount?.toFixed(2) || '0.00'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Profile
