import apiClient from './api'

export const orderService = {
  createOrder: async (orderData) => {
    const response = await apiClient.post('/orders', orderData)
    return response.data
  },

  getOrders: async () => {
    const response = await apiClient.get('/orders')
    return response.data
  },

  getOrderById: async (id) => {
    const response = await apiClient.get(`/orders/${id}`)
    return response.data
  },

  updateOrderStatus: async (id, status) => {
    const response = await apiClient.patch(`/orders/${id}/status`, { status })
    return response.data
  },

  cancelOrder: async (id) => {
    const response = await apiClient.delete(`/orders/${id}`)
    return response.data
  }
}