import { useCart } from '../../context/CartContext'

const FoodCard = ({ food }) => {
  const { items, addItem, increaseQuantity, decreaseQuantity } = useCart()
  
  const cartItem = items.find(item => item.id === food.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAddToCart = () => {
    addItem({
      id: food.id,
      name: food.name,
      price: food.price,
      image: food.image
    })
  }

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '1rem',
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <img 
        src={food.image} 
        alt={food.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '4px',
          marginBottom: '0.5rem'
        }}
      />
      <h3 style={{ margin: '0.5rem 0', fontSize: '1.1rem' }}>{food.name}</h3>
      <p style={{ color: '#666', margin: '0.25rem 0' }}>{food.category}</p>
      <p style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#e74c3c' }}>
        ${food.price.toFixed(2)}
      </p>
      
      {quantity === 0 ? (
        <button 
          onClick={handleAddToCart}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginTop: '0.5rem'
          }}
        >
          Add to Cart
        </button>
      ) : (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '0.5rem',
          padding: '0.5rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '4px'
        }}>
          <button 
            onClick={() => decreaseQuantity(food.id)}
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
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{quantity}</span>
          <button 
            onClick={() => increaseQuantity(food.id)}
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
      )}
    </div>
  )
}

export default FoodCard