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

    window.dispatchEvent(
      new CustomEvent('app-toast', {
        detail: {
          type: 'success',
          message: `${food.name} added to cart`
        }
      })
    )
  }

  return (
    <article className="food-card">
      <img
        className="food-card-image"
        src={food.image}
        alt={food.name}
      />
      <h3 className="food-card-title">{food.name}</h3>
      <div className="food-card-meta-row">
        <span className={`food-card-veg-pill ${food.isVeg ? 'veg' : 'non-veg'}`}>
          {food.isVeg ? 'Veg' : 'Non-Veg'}
        </span>
        {food.course && <span className="food-card-course-pill">{food.course}</span>}
      </div>
      <p className="food-card-category">{food.category}</p>
      {food.restaurant && (
        <p className="food-card-restaurant">
          {food.restaurant}
        </p>
      )}
      <p className="food-card-price">
        ${food.price.toFixed(2)}
      </p>

      {quantity === 0 ? (
        <button
          onClick={handleAddToCart}
          className="food-card-add-btn"
        >
          Add to Cart
        </button>
      ) : (
        <div className="food-card-qty-wrap">
          <button
            onClick={() => decreaseQuantity(food.id)}
            className="food-card-qty-btn danger"
          >
            -
          </button>
          <span className="food-card-qty-text">{quantity}</span>
          <button
            onClick={() => increaseQuantity(food.id)}
            className="food-card-qty-btn success"
          >
            +
          </button>
        </div>
      )}
    </article>
  )
}

export default FoodCard