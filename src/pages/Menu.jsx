import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import FoodCard from '../components/ui/FoodCard'
import { dummyFoods, restaurantDirectory } from '../utils/dummyData'

const FILTER_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'top-rated', label: 'Top Rated ⭐' },
  { id: 'fast-delivery', label: 'Fast Delivery ⚡' },
  { id: 'budget-friendly', label: 'Budget Friendly 💰' }
]

const slugToCategory = {
  pizza: 'Pizza',
  burgers: 'Burgers',
  burger: 'Burgers',
  biryani: 'Biryani',
  broast: 'Biryani',
  desserts: 'Desserts',
  dessert: 'Desserts',
  shakes: 'Shakes',
  shake: 'Shakes',
  sandwiches: 'Sandwiches',
  sandwich: 'Sandwiches',
  pasta: 'Pasta',
  chicken: 'Chicken'
}

const Menu = () => {
  const { categorySlug } = useParams()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const selectedCategoryFromQuery = searchParams.get('category')

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('rating')
  const [activeChip, setActiveChip] = useState('all')
  const [isLoadingRestaurants, setIsLoadingRestaurants] = useState(false)

  const selectedCategory = categorySlug
    ? (slugToCategory[categorySlug.toLowerCase()] || categorySlug.replace(/-/g, ' '))
    : selectedCategoryFromQuery

  const normalizedCategory = selectedCategory
    ? (slugToCategory[selectedCategory.toLowerCase()] || selectedCategory)
    : null

  const filteredFoodsByCategory = normalizedCategory
    ? dummyFoods.filter((food) => food.category.toLowerCase() === normalizedCategory.toLowerCase())
    : dummyFoods

  const visibleFoods = filteredFoodsByCategory.filter((food) => {
    if (!searchTerm.trim()) {
      return true
    }

    const term = searchTerm.trim().toLowerCase()
    return (
      food.name.toLowerCase().includes(term) ||
      food.restaurant.toLowerCase().includes(term) ||
      food.course.toLowerCase().includes(term)
    )
  })

  const groupedByRestaurant = visibleFoods.reduce((accumulator, food) => {
    if (!accumulator[food.restaurant]) {
      accumulator[food.restaurant] = []
    }
    accumulator[food.restaurant].push(food)
    return accumulator
  }, {})

  const restaurantEntries = useMemo(() => {
    let entries = Object.entries(groupedByRestaurant).map(([restaurant, foods]) => {
      const info = restaurantDirectory.find((restaurantItem) => restaurantItem.name === restaurant) || {
        name: restaurant,
        cuisine: 'Mixed Cuisine',
        rating: 4.2,
        deliveryTime: '25-35 min',
        image: foods[0]?.image,
        isPopular: false
      }

      const averagePrice = foods.reduce((sum, item) => sum + item.price, 0) / foods.length
      const quickMinutes = Number(info.deliveryTime.split('-')[0])

      return {
        restaurant,
        foods,
        info,
        averagePrice,
        quickMinutes
      }
    })

    if (activeChip === 'top-rated') {
      entries = entries.filter((entry) => entry.info.rating >= 4.7)
    }

    if (activeChip === 'fast-delivery') {
      entries = entries.filter((entry) => entry.quickMinutes <= 22)
    }

    if (activeChip === 'budget-friendly') {
      entries = entries.filter((entry) => entry.averagePrice <= 8.5)
    }

    return entries.sort((first, second) => {
      if (sortBy === 'delivery') {
        return first.quickMinutes - second.quickMinutes
      }
      if (sortBy === 'price') {
        return first.averagePrice - second.averagePrice
      }
      return second.info.rating - first.info.rating
    })
  }, [activeChip, groupedByRestaurant, sortBy])

  const popularRestaurants = useMemo(
    () => restaurantEntries.filter((entry) => entry.info.isPopular).slice(0, 3),
    [restaurantEntries]
  )

  useEffect(() => {
    setIsLoadingRestaurants(true)
    const timeout = setTimeout(() => {
      setIsLoadingRestaurants(false)
    }, 350)

    return () => clearTimeout(timeout)
  }, [normalizedCategory, searchTerm, sortBy, activeChip])

  return (
    <div className="container menu-page">
      <div className="menu-header-row">
        <h1>{normalizedCategory ? `Best ${normalizedCategory} Places Near You` : 'Best Restaurants Near You'}</h1>
        {normalizedCategory && (
          <Link to="/menu" className="menu-clear-filter-btn">
            View All Categories
          </Link>
        )}
      </div>

      <div className="menu-controls-row">
        <input
          className="menu-search-input"
          type="text"
          placeholder="Search food, restaurant, or course"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          className="menu-sort-select"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="rating">Sort by Rating</option>
          <option value="delivery">Sort by Delivery Time</option>
          <option value="price">Sort by Avg Price</option>
        </select>
      </div>

      <div className="filter-chips-row" role="tablist" aria-label="Restaurant filters">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            className={`filter-chip ${activeChip === chip.id ? 'active' : ''}`}
            onClick={() => setActiveChip(chip.id)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {popularRestaurants.length > 0 && (
        <section className="popular-strip">
          <h2>Popular Near You</h2>
          <div className="popular-cards-row">
            {popularRestaurants.map(({ restaurant, info }) => (
              <article key={restaurant} className="popular-restaurant-card">
                <img src={info.image} alt={restaurant} />
                <div>
                  <h3>{restaurant}</h3>
                  <p>{info.cuisine}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {isLoadingRestaurants ? (
        <div className="restaurant-skeleton-grid">
          {Array.from({ length: 3 }).map((_, index) => (
            <article key={index} className="restaurant-skeleton-card">
              <div className="skeleton-line skeleton-image" />
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-meta" />
              <div className="skeleton-food-grid">
                {Array.from({ length: 4 }).map((__, foodIndex) => (
                  <div key={`${index}-${foodIndex}`} className="skeleton-line skeleton-food" />
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : restaurantEntries.length === 0 ? (
        <div className="menu-empty-state">
          <h2>No restaurants found for this filter.</h2>
          <p>Try another chip, search keyword, or view full menu.</p>
          <Link to="/menu" className="menu-clear-filter-btn">
            Explore Full Menu
          </Link>
        </div>
      ) : (
        <div className="restaurant-sections">
          {restaurantEntries.map(({ restaurant, foods, info }) => (
            <section key={restaurant} className="restaurant-section-card">
              <div className="restaurant-section-head">
                <div className="restaurant-profile-wrap">
                  <img src={info.image} alt={restaurant} className="restaurant-cover-image" />
                  <div>
                    <h2>
                      {restaurant}
                      {info.rating >= 4.8 && <span className="top-rated-tag">Top Rated</span>}
                    </h2>
                    <p className="restaurant-meta-text">
                      <span>⭐ {info.rating.toFixed(1)}</span>
                      <span>⏱️ {info.deliveryTime}</span>
                      <span>{info.cuisine}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="restaurant-food-grid">
                {foods.map((food) => (
                  <FoodCard key={food.id} food={food} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

export default Menu
