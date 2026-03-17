const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Food Delivery API Server Running' })
})

// Routes (will be added later)
// app.use('/api/auth', require('./routes/authRoutes'))
// app.use('/api/foods', require('./routes/foodRoutes'))
// app.use('/api/orders', require('./routes/orderRoutes'))
// app.use('/api/payments', require('./routes/paymentRoutes'))

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})