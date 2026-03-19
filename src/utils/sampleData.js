export const createSampleOrders = () => {
  const sampleOrders = [
    {
      id: 1001,
      items: [
        { id: 1, name: "Margherita Pizza", price: 12.99, quantity: 2 },
        { id: 2, name: "Chicken Burger", price: 8.99, quantity: 1 }
      ],
      address: {
        fullName: "John Doe",
        phone: "9876543210",
        street: "123 Main Street",
        city: "New York",
        pincode: "10001"
      },
      totalAmount: 37.96,
      paymentMethod: "cod",
      orderStatus: "Placed",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 1002,
      items: [
        { id: 3, name: "Chicken Biryani", price: 15.99, quantity: 1 }
      ],
      address: {
        fullName: "Jane Smith",
        phone: "9876543211",
        street: "456 Oak Avenue",
        city: "Los Angeles",
        pincode: "90210"
      },
      totalAmount: 23.98,
      paymentMethod: "cod",
      orderStatus: "Preparing",
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 1003,
      items: [
        { id: 4, name: "Pad Thai", price: 11.99, quantity: 1 },
        { id: 6, name: "Chocolate Cake", price: 5.99, quantity: 2 }
      ],
      address: {
        fullName: "Mike Johnson",
        phone: "9876543212",
        street: "789 Pine Road",
        city: "Chicago",
        pincode: "60601"
      },
      totalAmount: 26.96,
      paymentMethod: "cod",
      orderStatus: "On The Way",
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString()
    },
    {
      id: 1004,
      items: [
        { id: 5, name: "Caesar Salad", price: 7.99, quantity: 3 }
      ],
      address: {
        fullName: "Sarah Wilson",
        phone: "9876543213",
        street: "321 Elm Street",
        city: "Miami",
        pincode: "33101"
      },
      totalAmount: 26.96,
      paymentMethod: "cod",
      orderStatus: "Delivered",
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    }
  ]

  const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
  if (existingOrders.length === 0) {
    localStorage.setItem('orders', JSON.stringify(sampleOrders))
  }
}