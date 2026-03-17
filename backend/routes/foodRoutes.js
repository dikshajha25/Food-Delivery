const express = require('express')
const router = express.Router()
const { getAllFoods, getFoodById, createFood } = require('../controllers/foodController')

// Routes will be implemented here
// router.get('/', getAllFoods)
// router.get('/:id', getFoodById)
// router.post('/', createFood)

module.exports = router