import { createContext, useReducer, useCallback } from 'react'

export const AppContext = createContext()

// Initial state
const initialState = {
  theme: 'light',
  favorites: [],
  cart: [],
  userProfile: {
    name: 'John Doe',
    email: 'john@example.com',
    joinDate: '2024-01-15',
    avatar: '👤'
  },
  notifications: 0
}

// Reducer function
export const appReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
      }

    case 'ADD_TO_FAVORITES':
      // Avoid duplicates
      if (state.favorites.some(fav => fav.id === action.payload.id)) {
        return state
      }
      return {
        ...state,
        favorites: [...state.favorites, action.payload]
      }

    case 'REMOVE_FROM_FAVORITES':
      return {
        ...state,
        favorites: state.favorites.filter(fav => fav.id !== action.payload)
      }

    case 'CLEAR_FAVORITES':
      return {
        ...state,
        favorites: []
      }

    case 'ADD_TO_CART':
      // Check if item already in cart
      const existingItem = state.cart.find(item => item.id === action.payload.id)
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          )
        }
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: action.payload.quantity || 1 }]
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      }

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        )
      }

    case 'CLEAR_CART':
      return {
        ...state,
        cart: []
      }

    case 'INCREMENT_NOTIFICATIONS':
      return {
        ...state,
        notifications: state.notifications + 1
      }

    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: 0
      }

    case 'UPDATE_PROFILE':
      return {
        ...state,
        userProfile: { ...state.userProfile, ...action.payload }
      }

    default:
      return state
  }
}

// Context Provider Component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Memoized action creators for convenience
  const toggleTheme = useCallback(() => {
    dispatch({ type: 'TOGGLE_THEME' })
  }, [])

  const addToFavorites = useCallback((item) => {
    dispatch({ type: 'ADD_TO_FAVORITES', payload: item })
  }, [])

  const removeFromFavorites = useCallback((id) => {
    dispatch({ type: 'REMOVE_FROM_FAVORITES', payload: id })
  }, [])

  const clearFavorites = useCallback(() => {
    dispatch({ type: 'CLEAR_FAVORITES' })
  }, [])

  const addToCart = useCallback((item) => {
    dispatch({ type: 'ADD_TO_CART', payload: item })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id })
  }, [])

  const updateCartQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' })
  }, [])

  const incrementNotifications = useCallback(() => {
    dispatch({ type: 'INCREMENT_NOTIFICATIONS' })
  }, [])

  const clearNotifications = useCallback(() => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' })
  }, [])

  const updateProfile = useCallback((profileData) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: profileData })
  }, [])

  const value = {
    state,
    dispatch,
    toggleTheme,
    addToFavorites,
    removeFromFavorites,
    clearFavorites,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    incrementNotifications,
    clearNotifications,
    updateProfile
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
