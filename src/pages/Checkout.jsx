import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Checkout = () => {
  const navigate = useNavigate()
  const { items, totalPrice, deliveryFee, grandTotal, clearCart } = useCart()
  const { isAuthenticated } = useAuth()
  
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    pincode: ''
  })
  
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const taxes = totalPrice * 0.05 // 5% tax
  const finalTotal = totalPrice + deliveryFee + taxes

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    if (items.length === 0) {
      navigate('/cart')
      return
    }
  }, [isAuthenticated, items.length, navigate])

  const validateForm = () => {
    const newErrors = {}
    
    if (!address.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!address.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!/^\d{10}$/.test(address.phone.replace(/\D/g, ''))) newErrors.phone = 'Valid 10-digit phone number required'
    if (!address.street.trim()) newErrors.street = 'Street address is required'
    if (!address.city.trim()) newErrors.city = 'City is required'
    if (!address.pincode.trim()) newErrors.pincode = 'Pincode is required'
    else if (!/^\d{6}$/.test(address.pincode)) newErrors.pincode = 'Valid 6-digit pincode required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field, value) => {
    setAddress(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handlePlaceOrder = async () => {
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    const orderObject = {
      id: Date.now(),
      items: items,
      address: address,
      totalAmount: finalTotal,
      paymentMethod: paymentMethod,
      orderStatus: 'Placed',
      createdAt: new Date().toISOString()
    }
    
    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    existingOrders.push(orderObject)
    localStorage.setItem('orders', JSON.stringify(existingOrders))
    
    // Clear cart
    clearCart()
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false)
      navigate('/orders')
    }, 1000)
  }

  if (items.length === 0) {
    return null // Will redirect
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Left Column - Address Form */}
        <div>
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            border: '1px solid #ddd',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Delivery Address</h3>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Full Name *</label>
                <input
                  type="text"
                  value={address.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${errors.fullName ? '#dc3545' : '#ddd'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.fullName}</span>}
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Phone Number *</label>
                <input
                  type="tel"
                  value={address.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${errors.phone ? '#dc3545' : '#ddd'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="Enter 10-digit phone number"
                />
                {errors.phone && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.phone}</span>}
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Street Address *</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => handleInputChange('street', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: `1px solid ${errors.street ? '#dc3545' : '#ddd'}`,
                    borderRadius: '4px'
                  }}
                  placeholder="House no, Building, Street"
                />
                {errors.street && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.street}</span>}
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>City *</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: `1px solid ${errors.city ? '#dc3545' : '#ddd'}`,
                      borderRadius: '4px'
                    }}
                    placeholder="City"
                  />
                  {errors.city && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.city}</span>}
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 'bold' }}>Pincode *</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={(e) => handleInputChange('pincode', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: `1px solid ${errors.pincode ? '#dc3545' : '#ddd'}`,
                      borderRadius: '4px'
                    }}
                    placeholder="6-digit pincode"
                  />
                  {errors.pincode && <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>{errors.pincode}</span>}
                </div>
              </div>
            </div>
          </div>
          
          {/* Payment Method */}
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            border: '1px solid #ddd'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Payment Method</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>💵 Cash on Delivery</span>
              </label>
              
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  disabled
                />
                <span>💳 Online Payment (Coming Soon)</span>
              </label>
            </div>
          </div>
        </div>
        
        {/* Right Column - Order Summary */}
        <div style={{
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          border: '1px solid #ddd',
          height: 'fit-content'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
          
          {/* Cart Items */}
          <div style={{ marginBottom: '1rem' }}>
            {items.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.5rem 0',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>{item.name}</p>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#666' }}>Qty: {item.quantity}</p>
                </div>
                <span style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          {/* Price Breakdown */}
          <div style={{ borderTop: '1px solid #ddd', paddingTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Delivery Fee:</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Taxes (5%):</span>
              <span>${taxes.toFixed(2)}</span>
            </div>
            
            <hr style={{ margin: '1rem 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          
          <button
            onClick={handlePlaceOrder}
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '1rem',
              backgroundColor: isSubmitting ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              marginTop: '1.5rem'
            }}
          >
            {isSubmitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout