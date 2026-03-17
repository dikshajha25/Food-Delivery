const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [{
    food: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Food',
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  address: {
    fullName: String,
    phone: String,
    street: String,
    city: String,
    pincode: String
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'online'],
    required: true
  },
  orderStatus: {
    type: String,
    enum: ['Placed', 'Preparing', 'On The Way', 'Delivered'],
    default: 'Placed'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Order', orderSchema)