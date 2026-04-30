import React, { useState, useEffect } from 'react'
import { HiAdjustments, HiSparkles, HiTrendingUp, HiStar, HiShieldCheck } from 'react-icons/hi'
import ProductList from '../components/ProductList'
import SettingsPanel from '../components/SettingsPanel'

const HomePage = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen pt-20 pb-12">
      
      {/* Hero Section with Animation */}
      <div className="relative overflow-hidden bg-gradient-to-br from-champagne/50 via-transparent to-gold/10 dark:from-gray-900/50 dark:to-gold/5 py-12 mb-8">
        {/* Animated background shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-rose-gold/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 dark:bg-gold/20 mb-6 animate-pulse-gold">
                <HiSparkles className="w-4 h-4 text-gold" />
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">Limited Edition</span>
              </div>
              
              {/* Main Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4">
                <span className="gold-gradient bg-clip-text text-transparent">Luxury</span>
                <span className="text-gray-800 dark:text-white"> Collection</span>
              </h1>
              
              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 max-w-lg mx-auto lg:mx-0">
                Discover our handpicked selection of premium products from world-renowned brands. 
                Experience the pinnacle of quality and elegance.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold gold-gradient bg-clip-text text-transparent">500+</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold gold-gradient bg-clip-text text-transparent">50+</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Brands</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold gold-gradient bg-clip-text text-transparent">10k+</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Happy Customers</div>
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="gold-gradient px-8 py-3 rounded-xl text-white font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                >
                  <span className="flex items-center gap-2">
                    Shop Now
                    <HiTrendingUp className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="px-8 py-3 rounded-xl border-2 border-gold/50 text-gold font-semibold hover:bg-gold/10 transition-all duration-300 hover:scale-105 group"
                >
                  <span className="flex items-center gap-2">
                    <HiAdjustments className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                    Customize
                  </span>
                </button>
              </div>
            </div>
            
            {/* Right Content - Animated Cards */}
            <div className="flex-1 grid grid-cols-2 gap-4 max-w-md animate-fade-in-up-delayed">
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center mb-3">
                    <HiStar className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">Premium Quality</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Highest standards</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center mb-3">
                    <HiShieldCheck className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">Secure Shopping</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">100% protected</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center mb-3">
                    <HiTruck className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">Free Shipping</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Worldwide delivery</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center mb-3">
                    <HiSparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white">24/7 Support</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Always here for you</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Products Section */}
      <div id="products" className="container mx-auto px-4">
        {/* Section Header with Animation */}
        <div className={`text-center mb-10 transition-all duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 dark:bg-gold/20 mb-4">
            <HiSparkles className="w-4 h-4 text-gold" />
            <span className="text-xs font-semibold text-gold uppercase tracking-wider">Handpicked For You</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="text-gray-800 dark:text-white">Our </span>
            <span className="gold-gradient bg-clip-text text-transparent">Premium Collection</span>
          </h2>
          
          <div className="w-24 h-1 gold-gradient rounded-full mx-auto mb-4" />
          
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our curated selection of luxury products, each chosen for exceptional quality 
            and timeless design. Elevate your lifestyle with our exclusive collections.
          </p>
        </div>
        
        {/* Product List */}
        <div className="animate-fade-in-up">
          <ProductList />
        </div>
        
        {/* Trust Banner */}
        <div className="mt-16 py-8 border-t border-gold/20 dark:border-gold/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="group cursor-pointer">
              <div className="w-12 h-12 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                <HiTruck className="w-6 h-6 text-gold" />
              </div>
              <p className="font-semibold text-gray-800 dark:text-white">Free Express Shipping</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">On orders over $100</p>
            </div>
            <div className="group cursor-pointer">
              <div className="w-12 h-12 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                <HiShieldCheck className="w-6 h-6 text-gold" />
              </div>
              <p className="font-semibold text-gray-800 dark:text-white">Secure Payment</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">256-bit SSL encryption</p>
            </div>
            <div className="group cursor-pointer">
              <div className="w-12 h-12 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                <HiStar className="w-6 h-6 text-gold" />
              </div>
              <p className="font-semibold text-gray-800 dark:text-white">Premium Quality</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">100% satisfaction</p>
            </div>
            <div className="group cursor-pointer">
              <div className="w-12 h-12 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-3 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                <HiSparkles className="w-6 h-6 text-gold" />
              </div>
              <p className="font-semibold text-gray-800 dark:text-white">24/7 Customer Support</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Always here to help</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Settings Panel */}
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  )
}

// Import missing icon
import { HiTruck } from 'react-icons/hi'

export default HomePage