const express = require('express')
const router = express.Router()
const { createPaymentIntent, handleWebhook } = require('../controllers/paymentController')

// Routes will be implemented here
// router.post('/create-payment-intent', createPaymentIntent)
// router.post('/webhook', handleWebhook)

module.exports = router