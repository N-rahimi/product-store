import React, { useState, useEffect, useRef } from 'react'
import { 
  HiX, HiSun, HiMoon, HiViewGrid, HiViewList, HiGlobeAlt, 
  HiOutlineColorSwatch, HiOutlineDesktopComputer, HiOutlineDatabase,
  HiCheck, HiSparkles, HiCog
} from 'react-icons/hi'
import { useSettings } from '../context/SettingsContext'
import { useCategories } from '../hooks/useProducts'

const SettingsPanel = ({ isOpen, onClose }) => {
  const { settings, dispatch } = useSettings()
  const { data: categories } = useCategories()
  const [activeTab, setActiveTab] = useState('appearance')
  const [isClosing, setIsClosing] = useState(false)
  const panelRef = useRef()

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 300)
  }

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  // Close on swipe (mobile)
  useEffect(() => {
    let touchStart = 0
    const handleTouchStart = (e) => {
      touchStart = e.touches[0].clientX
    }
    const handleTouchMove = (e) => {
      if (!panelRef.current) return
      const touchEnd = e.touches[0].clientX
      const diff = touchEnd - touchStart
      if (diff > 50 && touchStart > window.innerWidth - 100) {
        handleClose()
      }
    }
    
    if (isOpen) {
      document.addEventListener('touchstart', handleTouchStart)
      document.addEventListener('touchmove', handleTouchMove)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen && !isClosing) return null

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: HiOutlineColorSwatch },
    { id: 'preferences', label: 'Preferences', icon: HiOutlineDesktopComputer },
    { id: 'filters', label: 'Filters', icon: HiOutlineDatabase },
  ]

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop with blur */}
      <div 
        className={`absolute inset-0 transition-all duration-500 ${
          isClosing ? 'bg-black/0 backdrop-blur-none' : 'bg-black/60 backdrop-blur-sm'
        }`} 
        onClick={handleClose} 
      />
      
      {/* Panel */}
      <div 
        ref={panelRef}
        className={`relative w-full max-w-md bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 h-full shadow-2xl transition-all duration-500 transform ${
          isClosing ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-1 gold-gradient" />
        
        {/* Header */}
        <div className="relative p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="gold-gradient w-10 h-10 rounded-xl flex items-center justify-center shadow-lg animate-float">
                <HiCog className="w-5 h-5 text-white animate-spin-slow" style={{ animationDuration: '8s' }} />
              </div>
              <div>
                <h2 className="text-2xl font-bold gold-gradient bg-clip-text text-transparent">
                  Settings
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Customize your experience
                </p>
              </div>
            </div>
            <button 
              onClick={handleClose} 
              className="relative group p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-xl bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <HiX className="relative w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-4 border-b border-gray-200 dark:border-gray-800">
          {tabs.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'gold-gradient text-white shadow-lg' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className={`w-4 h-4 transition-all duration-300 ${isActive ? 'animate-pulse' : ''}`} />
                <span className="text-sm font-medium">{tab.label}</span>
                {isActive && (
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-0.5 gold-gradient rounded-full" />
                )}
              </button>
            )
          })}
        </div>

        <div className="p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
          
          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="space-y-6 animate-fade-in">
              {/* Theme Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <HiSparkles className="w-4 h-4 text-gold" />
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Theme Mode
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.theme === 'light' 
                        ? 'border-gold bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={`p-2 rounded-full transition-all duration-300 ${
                        settings.theme === 'light' ? 'gold-gradient' : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <HiSun className={`w-6 h-6 ${settings.theme === 'light' ? 'text-white' : 'text-gold'}`} />
                      </div>
                      <span className="text-sm font-medium">Light Mode</span>
                      {settings.theme === 'light' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                  
                  <button
                    onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.theme === 'dark' 
                        ? 'border-gold bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className={`p-2 rounded-full transition-all duration-300 ${
                        settings.theme === 'dark' ? 'gold-gradient' : 'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <HiMoon className={`w-6 h-6 ${settings.theme === 'dark' ? 'text-white' : 'text-gold'}`} />
                      </div>
                      <span className="text-sm font-medium">Dark Mode</span>
                      {settings.theme === 'dark' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* View Mode Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <HiViewGrid className="w-4 h-4 text-gold" />
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    View Mode
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'grid' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.viewMode === 'grid' 
                        ? 'border-gold bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <HiViewGrid className="w-6 h-6" />
                      <span className="text-sm font-medium">Grid View</span>
                      {settings.viewMode === 'grid' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                  
                  <button
                    onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'list' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.viewMode === 'list' 
                        ? 'border-gold bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <HiViewList className="w-6 h-6" />
                      <span className="text-sm font-medium">List View</span>
                      {settings.viewMode === 'list' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6 animate-fade-in">
              {/* Language Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <HiGlobeAlt className="w-4 h-4 text-gold" />
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Language
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => dispatch({ type: 'SET_LANGUAGE', payload: 'en' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.language === 'en' 
                        ? 'border-gold bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-2xl">🇬🇧</span>
                      <span className="text-sm font-medium">English</span>
                      {settings.language === 'en' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                  
                  <button
                    onClick={() => dispatch({ type: 'SET_LANGUAGE', payload: 'fa' })}
                    className={`relative group p-4 rounded-xl border-2 transition-all duration-300 ${
                      settings.language === 'fa' 
                        ? 'border-gold bg-gradient-to-br from-amber-50 to-amber-100 dark:from-gray-800 dark:to-gray-700 shadow-lg' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gold/50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-2xl">🇮🇷</span>
                      <span className="text-sm font-medium">فارسی</span>
                      {settings.language === 'fa' && (
                        <HiCheck className="absolute top-2 right-2 w-4 h-4 text-gold" />
                      )}
                    </div>
                  </button>
                </div>
              </div>

              {/* Animation Toggle (example) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                  <div>
                    <p className="font-medium text-gray-700 dark:text-gray-300">Animations</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Enable smooth animations</p>
                  </div>
                  <button className="relative w-12 h-6 rounded-full gold-gradient transition-all duration-300">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Filters Tab */}
          {activeTab === 'filters' && (
            <div className="space-y-6 animate-fade-in">
              {/* Category Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <HiOutlineDatabase className="w-4 h-4 text-gold" />
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Category Filter
                  </label>
                </div>
                <select
                  value={settings.selectedCategory}
                  onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value })}
                  className="w-full p-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:border-gold focus:outline-none transition-all duration-300 cursor-pointer"
                >
                  <option value="all">✨ All Categories</option>
                  {categories?.map(cat => (
                    <option key={cat} value={cat}>
                      📦 {cat.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range (example) */}
              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Price Range
                </label>
                <div className="flex gap-3">
                  <input 
                    type="number" 
                    placeholder="Min"
                    className="w-1/2 p-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-gold focus:outline-none"
                  />
                  <input 
                    type="number" 
                    placeholder="Max"
                    className="w-1/2 p-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
          <button
            onClick={handleClose}
            className="w-full gold-gradient py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
          >
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsPanel