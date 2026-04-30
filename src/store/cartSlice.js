import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const loadCartFromStorage = () => {
  const savedCart = localStorage.getItem('goldenCart')
  if (savedCart) {
    return JSON.parse(savedCart)
  }
  return {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
  }
}

const saveCartToStorage = (cart) => {
  localStorage.setItem('goldenCart', JSON.stringify(cart))
}

const initialState = loadCartFromStorage()

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload
      const existingItem = state.items.find(item => item.id === newItem.id)
      
      if (existingItem) {
        existingItem.quantity += 1
        existingItem.totalPrice += newItem.price
      } else {
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          price: newItem.price,
          image: newItem.image,
          quantity: 1,
          totalPrice: newItem.price,
        })
      }
      
      state.totalQuantity += 1
      state.totalPrice += newItem.price
      saveCartToStorage(state)
      toast.success(`Added ${newItem.title.substring(0, 20)}... to cart`)
    },
    
    removeItem: (state, action) => {
      const id = action.payload
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity
        state.totalPrice -= existingItem.totalPrice
        state.items = state.items.filter(item => item.id !== id)
        saveCartToStorage(state)
        toast.success('Item removed from cart')
      }
    },
    
    increaseQuantity: (state, action) => {
      const id = action.payload
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem) {
        existingItem.quantity += 1
        existingItem.totalPrice += existingItem.price
        state.totalQuantity += 1
        state.totalPrice += existingItem.price
        saveCartToStorage(state)
      }
    },
    
    decreaseQuantity: (state, action) => {
      const id = action.payload
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1
        existingItem.totalPrice -= existingItem.price
        state.totalQuantity -= 1
        state.totalPrice -= existingItem.price
        saveCartToStorage(state)
      } else if (existingItem && existingItem.quantity === 1) {
        cartSlice.caseReducers.removeItem(state, action)
      }
    },
    
    clearCart: (state) => {
      state.items = []
      state.totalQuantity = 0
      state.totalPrice = 0
      saveCartToStorage(state)
      toast.success('Cart cleared')
    },
  },
})

export const {
  addItem,
  removeItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer