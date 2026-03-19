import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { items, increaseQuantity, decreaseQuantity, removeItem, totalPrice, deliveryFee, grandTotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Your Cart is Empty</h1>
        <p style={{ margin: '1rem 0', color: '#666' }}>Add some delicious food to get started!</p>
        <Link to="/menu" style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#e74c3c',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px'
        }}>
          Browse Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Shopping Cart</h1>
        <button 
          onClick={clearCart}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Clear Cart
        </button>
      </div>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1fr' }}>
        <div>
          {items.map(item => (
            <div key={item.id} style={{
              display: 'flex',
              alignItems: 'center',
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              marginBottom: '1rem',
              backgroundColor: 'white'
            }}>
              <img 
                src={item.image} 
                alt={item.name}
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  marginRight: '1rem'
                }}
              />
              
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                <p style={{ color: '#e74c3c', fontWeight: 'bold', margin: 0 }}>
                  ${item.price.toFixed(2)}
                </p>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '4px'
                }}>
                  <button 
                    onClick={() => decreaseQuantity(item.id)}
                    style={{
                      width: '30px',
                      height: '30px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => increaseQuantity(item.id)}
                    style={{
                      width: '30px',
                      height: '30px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                </div>
                
                <div style={{ textAlign: 'right', minWidth: '80px' }}>
                  <p style={{ margin: 0, fontWeight: 'bold' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                
                <button 
                  onClick={() => removeItem(item.id)}
                  style={{
                    padding: '0.5rem',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{
          padding: '1.5rem',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: 'white',
          height: 'fit-content'
        }}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span>Delivery Fee:</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          
          <hr style={{ margin: '1rem 0' }} />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
          
          <Link to="/checkout" style={{
            display: 'block',
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            textAlign: 'center',
            borderRadius: '4px',
            fontWeight: 'bold'
          }}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart