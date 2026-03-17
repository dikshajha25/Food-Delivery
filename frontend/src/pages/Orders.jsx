import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Orders = () => {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders.reverse()) // Show latest first
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (orders.length === 0) {
    return (
      <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>My Orders</h1>
        <p style={{ margin: '1rem 0', color: '#666' }}>You haven't placed any orders yet.</p>
        <Link to="/menu" style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#e74c3c',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>My Orders</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {orders.map(order => (
          <div key={order.id} style={{
            backgroundColor: 'white',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0 }}>Order #{order.id}</h3>
                <p style={{ margin: '0.25rem 0', color: '#666' }}>{formatDate(order.createdAt)}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  backgroundColor: '#28a745',
                  color: 'white',
                  borderRadius: '4px',
                  fontSize: '0.875rem'
                }}>
                  {order.orderStatus}
                </span>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Items Ordered:</h4>
                {order.items.map(item => (
                  <div key={item.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Delivery Address:</h4>
                <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: 1.4 }}>
                  {order.address.fullName}<br/>
                  {order.address.phone}<br/>
                  {order.address.street}<br/>
                  {order.address.city}, {order.address.pincode}
                </p>
                
                <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>Total Paid:</span>
                    <span>${order.totalAmount.toFixed(2)}</span>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.25rem' }}>
                    Payment: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders