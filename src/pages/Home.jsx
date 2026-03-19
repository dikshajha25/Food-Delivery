import { Link } from 'react-router-dom'
import { dummyFoods } from '../utils/dummyData'

const Home = () => {
  const toCategorySlug = (name) => name.toLowerCase().replace(/\s+/g, '-')

  const categoryCatalog = [
    {
      name: 'Pizza',
      icon: '🍕',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&auto=format&fit=crop'
    },
    {
      name: 'Burgers',
      icon: '🍔',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop'
    },
    {
      name: 'Biryani',
      icon: '🍚',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500&auto=format&fit=crop'
    },
    {
      name: 'Desserts',
      icon: '🍰',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop'
    },
    {
      name: 'Shakes',
      icon: '🥤',
      image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500&auto=format&fit=crop'
    },
    {
      name: 'Sandwiches',
      icon: '🥪',
      image: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=500&auto=format&fit=crop'
    },
    {
      name: 'Pasta',
      icon: '🍝',
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&auto=format&fit=crop'
    },
    {
      name: 'Chicken',
      icon: '🍗',
      image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&auto=format&fit=crop'
    }
  ]

  const categories = categoryCatalog.map((category) => {
    const matchedFoods = dummyFoods.filter((food) => food.category === category.name)
    const restaurants = new Set(matchedFoods.map((food) => food.restaurant)).size

    return {
      ...category,
      products: `${restaurants} Restaurants • ${matchedFoods.length} Items`
    }
  })

  const featuredRestaurants = [
    {
      name: 'Sweet Spoon Cafe',
      cuisine: 'Desserts & Coffee',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&auto=format&fit=crop'
    },
    {
      name: 'Tomato Garden',
      cuisine: 'Italian Delights',
      image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=700&auto=format&fit=crop'
    },
    {
      name: 'Spice Route',
      cuisine: 'Grills & Sides',
      image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=700&auto=format&fit=crop'
    }
  ]

  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="hero-kicker">LEARN HOW TO MAKE</p>
            <h1>Order Healthy and Fresh Food Any Time</h1>
            <p>
              Find top-rated restaurants, trending dishes, and quick delivery in your city.
              Fresh flavors are just a few clicks away.
            </p>
            <div className="hero-search-bar">
              <div className="search-input-wrap">
                <label htmlFor="keyword">Keyword</label>
                <input id="keyword" type="text" placeholder="What are you looking for, e.g. Pizza, Burger" />
              </div>
              <div className="search-input-wrap">
                <label htmlFor="location">Location</label>
                <select id="location" defaultValue="">
                  <option value="" disabled>
                    Select a Location
                  </option>
                  <option value="new-york">New York</option>
                  <option value="chicago">Chicago</option>
                  <option value="los-angeles">Los Angeles</option>
                </select>
              </div>
              <Link to="/menu" className="search-cta">Search</Link>
            </div>
          </div>
          <div className="hero-image-wrap" aria-hidden="true">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000&auto=format&fit=crop"
              alt="Burger"
            />
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <p className="section-kicker">TOP FOODS</p>
          <h2 className="section-title">Our Categories</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/menu/${toCategorySlug(category.name)}`}
                className="category-card"
              >
                <span className="category-icon" aria-hidden="true">{category.icon}</span>
                <img src={category.image} alt={category.name} />
                <h3>{category.name}</h3>
                <p>{category.products}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <p className="section-kicker">TOP RESTAURANTS</p>
          <h2 className="section-title">Most Featured Restaurant</h2>
          <div className="featured-grid">
            {featuredRestaurants.map((restaurant) => (
              <article key={restaurant.name} className="featured-card">
                <img src={restaurant.image} alt={restaurant.name} />
                <div className="featured-overlay">
                  <h3>{restaurant.name}</h3>
                  <p>{restaurant.cuisine}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home