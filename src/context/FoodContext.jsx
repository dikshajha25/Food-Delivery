import { createContext, useContext, useReducer } from 'react'

const FoodContext = createContext()

const foodReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FOODS':
      return { ...state, foods: action.payload, loading: false }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    case 'SET_CATEGORIES':
      return { ...state, categories: action.payload }
    default:
      return state
  }
}

export const FoodProvider = ({ children }) => {
  const [state, dispatch] = useReducer(foodReducer, {
    foods: [],
    categories: [],
    loading: false,
    error: null
  })

  const setFoods = (foods) => dispatch({ type: 'SET_FOODS', payload: foods })
  const setLoading = (loading) => dispatch({ type: 'SET_LOADING', payload: loading })
  const setError = (error) => dispatch({ type: 'SET_ERROR', payload: error })
  const setCategories = (categories) => dispatch({ type: 'SET_CATEGORIES', payload: categories })

  return (
    <FoodContext.Provider value={{
      ...state,
      setFoods,
      setLoading,
      setError,
      setCategories
    }}>
      {children}
    </FoodContext.Provider>
  )
}

export const useFood = () => {
  const context = useContext(FoodContext)
  if (!context) {
    throw new Error('useFood must be used within FoodProvider')
  }
  return context
}