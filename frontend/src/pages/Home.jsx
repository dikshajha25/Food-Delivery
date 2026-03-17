import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="container" style={{ padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#333' }}>
          Welcome to Food Delivery
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
          Order your favorite food from the best restaurants in town!
        </p>
        <Link to="/menu" style={{
          display: 'inline-block',
          padding: '1rem 2rem',
          backgroundColor: '#e74c3c',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          fontWeight: 'bold'
        }}>
          Browse Menu 🍽️
        </Link>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginTop: '3rem'
      }}>
        <div style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
          <h3>Fast Delivery</h3>
          <p>Get your food delivered in 30 minutes or less</p>
        </div>
        
        <div style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍴</div>
          <h3>Fresh Food</h3>
          <p>All meals are prepared fresh with quality ingredients</p>
        </div>
        
        <div style={{ textAlign: 'center', padding: '1.5rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💳</div>
          <h3>Easy Payment</h3>
          <p>Multiple payment options for your convenience</p>
        </div>
      </div>
    </div>
  )
}

export default Home