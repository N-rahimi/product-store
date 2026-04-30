import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { 
  HiShoppingCart, HiSun, HiMoon, HiViewGrid, HiViewList, 
  HiSparkles, HiMenu, HiX, HiUser, HiHeart 
} from 'react-icons/hi'
import { useSettings } from '../../context/SettingsContext'

const Navbar = () => {
  const { totalQuantity } = useSelector((state) => state.cart)
  const { settings, dispatch } = useSettings()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('home')
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location])

  // Animated button component with 3D effect
  const GlowButton = ({ icon: Icon, onClick, label, isActive, badge }) => {
    const [isHovered, setIsHovered] = useState(false)
    const [isClicked, setIsClicked] = useState(false)

    return (
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsClicked(true)}
        onMouseUp={() => setTimeout(() => setIsClicked(false), 150)}
        className="relative group"
        style={{
          transform: isClicked ? 'scale(0.85)' : isHovered ? 'scale(1.15)' : 'scale(1)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {/* Multi-layer glow effect */}
        <div className={`absolute inset-0 rounded-full transition-all duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, rgba(255,215,0,0) 70%)',
          filter: 'blur(12px)',
          transform: 'scale(1.5)'
        }} />
        
        <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(255,215,0,0.2) 0%, rgba(255,215,0,0) 70%)',
          filter: 'blur(8px)'
        }} />
        
        {/* Main button */}
        <div className={`relative p-2.5 sm:p-3 rounded-2xl transition-all duration-300 overflow-hidden ${
          isActive 
            ? 'gold-gradient shadow-gold' 
            : 'bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm border border-white/20 dark:border-gray-700/30 hover:border-gold/50'
        }`}>
          {/* Shine effect on hover */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transition-transform duration-700 ${
            isHovered ? 'translate-x-full' : '-translate-x-full'
          }`} />
          
          <Icon className={`w-5 h-5 sm:w-5.5 sm:h-5.5 transition-all duration-300 ${
            isActive 
              ? 'text-white' 
              : isHovered 
                ? 'text-gold' 
                : 'text-gray-700 dark:text-gray-200'
          }`}
          style={{
            transform: isHovered ? 'rotate(8deg) scale(1.1)' : 'rotate(0deg) scale(1)',
            filter: isHovered ? 'drop-shadow(0 0 8px rgba(255,215,0,0.6))' : 'none'
          }} />
        </div>
        
        {/* Tooltip */}
        <div className={`absolute -bottom-10 left-1/2 transform -translate-x-1/2 px-2.5 py-1.5 rounded-lg transition-all duration-300 z-50 ${
          isHovered ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
        }`}
        style={{
          background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
          boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)'
        }}>
          <span className="text-white text-xs whitespace-nowrap font-medium">{label}</span>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1 w-2 h-2 rotate-45"
            style={{ background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)' }} />
        </div>
        
        {/* Badge for cart */}
        {badge && badge > 0 && (
          <span className="absolute -top-1.5 -right-1.5 gold-gradient text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center shadow-lg ring-2 ring-white dark:ring-gray-900 animate-bounce-in">
            {badge > 99 ? '99+' : badge}
          </span>
        )}
      </button>
    )
  }

  return (
    <>
      {/* Animated background gradient */}
      <div className={`fixed top-0 left-0 right-0 z-40 h-1 gold-gradient transition-all duration-500 ${
        scrolled ? 'opacity-100' : 'opacity-0'
      }`} />
      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl shadow-2xl py-2' 
          : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-3.5'
      } border-b border-gold/20 dark:border-gold/10`}>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo Section - Enhanced */}
            <Link 
              to="/" 
              className="group relative flex items-center gap-2.5"
              onMouseEnter={() => setActiveLink('home')}
            >
              {/* Animated background pulse */}
              <div className="absolute -inset-4 rounded-full bg-gold/0 group-hover:bg-gold/5 transition-all duration-500 blur-xl" />
              
              {/* 3D Logo Icon */}
              <div className="relative">
                <div className="gold-gradient w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-gold">
                  <HiSparkles className="text-white w-5 h-5 sm:w-5.5 sm:h-5.5 animate-pulse" />
                </div>
                
                {/* Rotating rings */}
                <div className="absolute inset-0 rounded-xl border-2 border-gold/60 animate-spin-slow" />
                <div className="absolute inset-0 rounded-xl border border-gold/30 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '4s' }} />
              </div>
              
              {/* Logo Text with gradient animation */}
              <div className="overflow-hidden">
                <span className="text-2xl sm:text-2.5xl font-black bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 dark:from-yellow-400 dark:via-yellow-500 dark:to-amber-500 bg-clip-text text-transparent transform transition-all duration-500 group-hover:scale-105 group-hover:translate-x-1 inline-block animate-gradient-text">
                  GOLDEN
                </span>
                <span className="text-2xl sm:text-2.5xl font-black text-gray-800 dark:text-white transform transition-all duration-500 group-hover:scale-105 inline-block">
                  STORE
                </span>
              </div>
            </Link>
            
            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {['Home', 'Shop', 'New', 'Sale'].map((item) => (
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : '#'}
                  className="relative px-4 py-2 text-gray-700 dark:text-gray-300 font-medium transition-all duration-300 hover:text-gold group"
                  onMouseEnter={() => setActiveLink(item.toLowerCase())}
                >
                  <span>{item}</span>
                  <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 gold-gradient transition-all duration-300 group-hover:w-full ${
                    activeLink === item.toLowerCase() ? 'w-full' : ''
                  }`} />
                </Link>
              ))}
            </div>
            
            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Search Button - New */}
              <GlowButton
                icon={HiHeart}
                onClick={() => {}}
                label="Wishlist"
                isActive={false}
              />
              
              {/* Theme Toggle */}
              <GlowButton
                icon={settings.theme === 'light' ? HiMoon : HiSun}
                onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                label={settings.theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                isActive={false}
              />
              
              {/* View Mode Toggle */}
              <GlowButton
                icon={settings.viewMode === 'grid' ? HiViewList : HiViewGrid}
                onClick={() => dispatch({ 
                  type: 'SET_VIEW_MODE', 
                  payload: settings.viewMode === 'grid' ? 'list' : 'grid' 
                })}
                label={settings.viewMode === 'grid' ? 'List View' : 'Grid View'}
                isActive={false}
              />
              
              {/* Account Button */}
              <GlowButton
                icon={HiUser}
                onClick={() => {}}
                label="Account"
                isActive={false}
              />
              
              {/* Cart Button */}
              <Link to="/cart">
                <GlowButton
                  icon={HiShoppingCart}
                  onClick={() => {}}
                  label="Shopping Cart"
                  isActive={location.pathname === '/cart'}
                  badge={totalQuantity}
                />
              </Link>
            </div>
            
            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              <Link to="/cart" className="relative">
                <div className="p-2.5 rounded-xl bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm">
                  <HiShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                </div>
                {totalQuantity > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 gold-gradient text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center animate-bounce-in">
                    {totalQuantity > 9 ? '9+' : totalQuantity}
                  </span>
                )}
              </Link>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm transition-all duration-300"
              >
                <div style={{
                  transform: mobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
                }}>
                  {mobileMenuOpen ? 
                    <HiX className="w-5 h-5 text-gray-700 dark:text-gray-200" /> : 
                    <HiMenu className="w-5 h-5 text-gray-700 dark:text-gray-200" />
                  }
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Enhanced */}
      <div
        style={{
          position: 'fixed',
          top: '72px',
          left: 0,
          right: 0,
          zIndex: 45,
          opacity: mobileMenuOpen ? 1 : 0,
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-30px)',
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
        }}
      >
        <div className="bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-b border-gold/20 dark:border-gold/10 shadow-2xl">
          <div className="container mx-auto px-4 py-5">
            <div className="flex flex-col gap-3">
              {/* Navigation Links */}
              <div className="flex flex-col gap-2 pb-3 border-b border-gray-200 dark:border-gray-800">
                {['Home', 'Shop', 'New', 'Sale', 'Wishlist'].map((item) => (
                  <Link
                    key={item}
                    to={item === 'Home' ? '/' : '#'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 font-medium hover:gold-gradient hover:text-white transition-all duration-300"
                  >
                    {item}
                  </Link>
                ))}
              </div>
              
              {/* Settings */}
              <button
                onClick={() => {
                  dispatch({ type: 'TOGGLE_THEME' })
                  setMobileMenuOpen(false)
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 hover:shadow-md transition-all duration-300"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium">Theme</span>
                <div className="flex items-center gap-2">
                  {settings.theme === 'light' ? 
                    <><HiMoon className="w-5 h-5 text-deep-gold" /> Dark</> : 
                    <><HiSun className="w-5 h-5 text-gold" /> Light</>
                  }
                </div>
              </button>
              
              <button
                onClick={() => {
                  dispatch({ type: 'SET_VIEW_MODE', payload: settings.viewMode === 'grid' ? 'list' : 'grid' })
                  setMobileMenuOpen(false)
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 hover:shadow-md transition-all duration-300"
              >
                <span className="text-gray-700 dark:text-gray-300 font-medium">View Mode</span>
                <div className="flex items-center gap-2">
                  {settings.viewMode === 'grid' ? 
                    <><HiViewList className="w-5 h-5" /> List</> : 
                    <><HiViewGrid className="w-5 h-5" /> Grid</>
                  }
                </div>
              </button>
              
              {/* Account Button Mobile */}
              <button className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 hover:shadow-md transition-all duration-300">
                <span className="text-gray-700 dark:text-gray-300 font-medium">Account</span>
                <HiUser className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar