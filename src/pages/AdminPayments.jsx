import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createSampleWebhookEvents } from '../utils/webhookData'

const AdminPayments = () => {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const [events, setEvents] = useState([])
  const [filteredEvents, setFilteredEvents] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [eventTypeFilter, setEventTypeFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEvent, setSelectedEvent] = useState(null)

  const statusColors = {
    'Success': '#28a745',
    'Pending': '#ffc107',
    'Failed': '#dc3545'
  }

  const eventTypes = [
    'checkout.session.completed',
    'payment_intent.succeeded',
    'payment_intent.failed',
    'payment_intent.processing'
  ]

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/')
      return
    }
    
    createSampleWebhookEvents()
    loadEvents()
  }, [isAuthenticated, user, navigate])

  useEffect(() => {
    filterEvents()
  }, [events, statusFilter, eventTypeFilter, searchTerm])

  const loadEvents = () => {
    const savedEvents = JSON.parse(localStorage.getItem('webhookEvents') || '[]')
    setEvents(savedEvents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
  }

  const filterEvents = () => {
    let filtered = [...events]
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(event => event.paymentStatus === statusFilter)
    }
    
    if (eventTypeFilter !== 'all') {
      filtered = filtered.filter(event => event.eventType === eventTypeFilter)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.orderId.toString().includes(searchTerm) ||
        event.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.eventId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilteredEvents(filtered)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status) => {
    const icons = {
      'Success': '✅',
      'Pending': '⏳',
      'Failed': '❌'
    }
    
    return (
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.25rem',
        padding: '0.25rem 0.75rem',
        backgroundColor: statusColors[status],
        color: 'white',
        borderRadius: '12px',
        fontSize: '0.875rem',
        fontWeight: 'bold'
      }}>
        {icons[status]} {status}
      </span>
    )
  }

  const openEventDetails = (event) => {
    setSelectedEvent(event)
  }

  const closeEventDetails = () => {
    setSelectedEvent(null)
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return null
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Stripe Webhook Events</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold' }}>Total Events: {filteredEvents.length}</span>
        </div>
      </div>

      {/* Filters and Search */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
        padding: '1.5rem',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '1px solid #ddd'
      }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Payment Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <option value="all">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Event Type:</label>
          <select
            value={eventTypeFilter}
            onChange={(e) => setEventTypeFilter(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          >
            <option value="all">All Event Types</option>
            {eventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Search:</label>
          <input
            type="text"
            placeholder="Order ID, Email, or Event ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
        </div>
      </div>

      {/* Events Table */}
      {filteredEvents.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: 'white',
          borderRadius: '8px',
          border: '1px solid #ddd'
        }}>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>No webhook events found</p>
        </div>
      ) : (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          border: '1px solid #ddd',
          overflow: 'hidden'
        }}>
          {/* Table Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 1fr 1fr auto',
            gap: '1rem',
            padding: '1rem',
            backgroundColor: '#f8f9fa',
            borderBottom: '2px solid #ddd',
            fontWeight: 'bold'
          }}>
            <div>Event ID</div>
            <div>Event Type</div>
            <div>Order ID</div>
            <div>Amount</div>
            <div>Status</div>
            <div>Customer</div>
            <div>Timestamp</div>
            <div>Actions</div>
          </div>
          
          {/* Table Rows */}
          {filteredEvents.map(event => (
            <div key={event.eventId} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr 1fr 1fr 1fr 1fr 1fr auto',
              gap: '1rem',
              padding: '1rem',
              alignItems: 'center',
              borderBottom: '1px solid #eee'
            }}>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {event.eventId.substring(0, 12)}...
              </div>
              
              <div>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#e9ecef',
                  borderRadius: '4px',
                  fontSize: '0.875rem',
                  fontFamily: 'monospace'
                }}>
                  {event.eventType}
                </span>
              </div>
              
              <div style={{ fontWeight: 'bold' }}>#{event.orderId}</div>
              
              <div style={{ fontWeight: 'bold' }}>
                ${event.amount.toFixed(2)} {event.currency}
              </div>
              
              <div>{getStatusBadge(event.paymentStatus)}</div>
              
              <div style={{ fontSize: '0.875rem' }}>
                {event.customerEmail.split('@')[0]}@...
              </div>
              
              <div style={{ fontSize: '0.875rem' }}>
                {formatDate(event.createdAt)}
              </div>
              
              <div>
                <button
                  onClick={() => openEventDetails(event)}
                  style={{
                    padding: '0.5rem',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '2rem',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Webhook Event Details</h3>
              <button
                onClick={closeEventDetails}
                style={{
                  padding: '0.5rem',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                ✕ Close
              </button>
            </div>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Event ID:</strong>
                <span style={{ fontFamily: 'monospace', backgroundColor: '#f8f9fa', padding: '0.25rem', borderRadius: '4px' }}>
                  {selectedEvent.eventId}
                </span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Event Type:</strong>
                <span style={{ fontFamily: 'monospace' }}>{selectedEvent.eventType}</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Order ID:</strong>
                <span>#{selectedEvent.orderId}</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Amount:</strong>
                <span>${selectedEvent.amount.toFixed(2)} {selectedEvent.currency}</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Payment Status:</strong>
                {getStatusBadge(selectedEvent.paymentStatus)}
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Customer Email:</strong>
                <span>{selectedEvent.customerEmail}</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Payment Method:</strong>
                <span style={{ textTransform: 'capitalize' }}>{selectedEvent.paymentMethod}</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Stripe Session ID:</strong>
                <span style={{ fontFamily: 'monospace', backgroundColor: '#f8f9fa', padding: '0.25rem', borderRadius: '4px' }}>
                  {selectedEvent.stripeSessionId}
                </span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.5rem', alignItems: 'center' }}>
                <strong>Timestamp:</strong>
                <span>{new Date(selectedEvent.createdAt).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPayments