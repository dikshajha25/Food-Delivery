import apiClient from './api'

export const foodService = {
  getAllFoods: async () => {
    const response = await apiClient.get('/foods')
    return response.data
  },

  getFoodById: async (id) => {
    const response = await apiClient.get(`/foods/${id}`)
    return response.data
  },

  getFoodsByCategory: async (category) => {
    const response = await apiClient.get(`/foods/category/${category}`)
    return response.data
  },

  getCategories: async () => {
    const response = await apiClient.get('/categories')
    return response.data
  },

  searchFoods: async (query) => {
    const response = await apiClient.get(`/foods/search?q=${query}`)
    return response.data
  }
}