const express = require('express')
const router = express.Router()
const { createOrder, getOrders, updateOrderStatus } = require('../controllers/orderController')

// Routes will be implemented here
// router.post('/', createOrder)
// router.get('/', getOrders)
// router.patch('/:id/status', updateOrderStatus)

module.exports = router