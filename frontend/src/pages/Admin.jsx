import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createSampleOrders } from '../utils/sampleData'

const Admin = () => {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')
  const [expandedOrder, setExpandedOrder] = useState(null)

  const orderStatuses = ['Placed', 'Preparing', 'On The Way', 'Delivered']
  const statusColors = {
    'Placed': '#ffc107',
    'Preparing': '#17a2b8',
    'On The Way': '#fd7e14',
    'Delivered': '#28a745'
  }

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/')
      return
    }
    
    // Create sample orders for demo
    createSampleOrders()
    loadOrders()
  }, [isAuthenticated, user, navigate])

  useEffect(() => {
    filterAndSortOrders()
  }, [orders, statusFilter, sortOrder])

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders)
  }

  const filterAndSortOrders = () => {
    let filtered = [...orders]
    
    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.orderStatus === statusFilter)
    }
    
    // Sort by date
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt)
      const dateB = new Date(b.createdAt)
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB
    })
    
    setFilteredOrders(filtered)
  }

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, orderStatus: newStatus } : order
    )
    
    setOrders(updatedOrders)
    localStorage.setItem('orders', JSON.stringify(updatedOrders))
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId)
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return null
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Admin Order Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            onClick={() => navigate('/admin/payments')}
            style={{
              padding: '0.75rem 1rem',
              backgroundColor: '#6f42c1',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            💳 Payment Events
          </button>
          <span style={{ fontWeight: 'bold' }}>Total Orders: {filteredOrders.length}</span>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        padding: '1rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '1px solid #ddd'
      }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Filter by Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              minWidth: '150px'
            }}
          >
            <option value="all">All Orders</option>
            {orderStatuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Sort by Date:</label>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              minWidth: '150px'
            }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Orders Table - Desktop */}
      <div style={{ display: 'block' }}>
        {filteredOrders.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            backgroundColor: 'white',
            borderRadius: '8px',
            border: '1px solid #ddd'
          }}>
            <p style={{ color: '#666', fontSize: '1.1rem' }}>No orders found</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredOrders.map(order => (
              <div key={order.id} style={{
                backgroundColor: 'white',
                border: '1px solid #ddd',
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                {/* Order Header */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr auto',
                  gap: '1rem',
                  padding: '1rem',
                  alignItems: 'center',
                  backgroundColor: '#f8f9fa',
                  borderBottom: '1px solid #ddd'
                }}>
                  <div>
                    <strong>#{order.id}</strong>
                  </div>
                  
                  <div>
                    <strong>{order.address.fullName}</strong>
                    <div style={{ fontSize: '0.875rem', color: '#666' }}>{order.address.phone}</div>
                  </div>
                  
                  <div>
                    {formatDate(order.createdAt)}
                  </div>
                  
                  <div>
                    <strong>${order.totalAmount.toFixed(2)}</strong>
                  </div>
                  
                  <div>
                    {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online'}
                  </div>
                  
                  <div>
                    <select
                      value={order.orderStatus}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      style={{
                        padding: '0.25rem 0.5rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        backgroundColor: statusColors[order.orderStatus],
                        color: 'white',
                        fontWeight: 'bold'
                      }}
                    >
                      {orderStatuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <button
                      onClick={() => toggleOrderDetails(order.id)}
                      style={{
                        padding: '0.5rem',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      {expandedOrder === order.id ? 'Hide' : 'Details'}
                    </button>
                  </div>
                </div>
                
                {/* Order Details - Expandable */}
                {expandedOrder === order.id && (
                  <div style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                      {/* Items */}
                      <div>
                        <h4 style={{ marginBottom: '1rem' }}>Order Items:</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {order.items.map(item => (
                            <div key={item.id} style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '0.75rem',
                              backgroundColor: '#f8f9fa',
                              borderRadius: '4px'
                            }}>
                              <div>
                                <strong>{item.name}</strong>
                                <div style={{ fontSize: '0.875rem', color: '#666' }}>Quantity: {item.quantity}</div>
                              </div>
                              <div style={{ textAlign: 'right' }}>
                                <div>${item.price.toFixed(2)} each</div>
                                <div style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Delivery Address */}
                      <div>
                        <h4 style={{ marginBottom: '1rem' }}>Delivery Address:</h4>
                        <div style={{
                          padding: '1rem',
                          backgroundColor: '#f8f9fa',
                          borderRadius: '4px',
                          lineHeight: 1.5
                        }}>
                          <strong>{order.address.fullName}</strong><br/>
                          {order.address.phone}<br/>
                          {order.address.street}<br/>
                          {order.address.city}, {order.address.pincode}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin