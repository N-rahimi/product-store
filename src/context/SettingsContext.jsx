import React, { createContext, useContext, useReducer, useEffect } from 'react'

const SettingsContext = createContext()

const initialState = {
  theme: localStorage.getItem('theme') || 'light',
  viewMode: localStorage.getItem('viewMode') || 'grid',
  selectedCategory: 'all',
  language: 'en',
}

const settingsReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      const newTheme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', newTheme)
      return { ...state, theme: newTheme }
    
    case 'SET_VIEW_MODE':
      localStorage.setItem('viewMode', action.payload)
      return { ...state, viewMode: action.payload }
    
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload }
    
    case 'SET_LANGUAGE':
      localStorage.setItem('language', action.payload)
      return { ...state, language: action.payload }
    
    default:
      return state
  }
}

export const SettingsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(settingsReducer, initialState)
  
  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [state.theme])
  
  return (
    <SettingsContext.Provider value={{ settings: state, dispatch }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider')
  }
  return context
}