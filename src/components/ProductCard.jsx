import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { HiShoppingCart, HiHeart, HiEye, HiStar } from 'react-icons/hi'
import { addItem } from '../store/cartSlice'

const ProductCard = ({ product, viewMode }) => {
  const dispatch = useDispatch()
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsAdding(true)
    dispatch(addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    }))
    setTimeout(() => setIsAdding(false), 500)
  }

  // Random rating between 4 and 5
  const rating = (4 + Math.random()).toFixed(1)
  const reviewCount = Math.floor(Math.random() * 500) + 50

  if (viewMode === 'list') {
    return (
      <Link to={`/product/${product.id}`} className="block group">
        <div className={`relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden transition-all duration-500 ${
          isHovered ? 'shadow-2xl -translate-y-1' : 'shadow-lg translate-y-0'
        } gold-border`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}>
          
          {/* Animated background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10 transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
          
          {/* Shine effect */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transition-transform duration-700 ${
            isHovered ? 'translate-x-full' : '-translate-x-full'
          }`} />
          
          <div className="flex flex-col md:flex-row relative">
            
            {/* Image Section */}
            <div className="relative md:w-56 lg:w-64 h-56 md:h-auto overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
              {/* Image loading skeleton */}
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600" />
              )}
              
              <img 
                src={product.image} 
                alt={product.title}
                className={`w-full h-full object-contain p-6 transition-all duration-700 ${
                  imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                } ${isHovered ? 'scale-110 rotate-2' : 'scale-100 rotate-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
              
              {/* Discount badge */}
              <div className="absolute top-3 left-3 gold-gradient text-white text-xs font-bold rounded-lg px-2 py-1 shadow-lg">
                -20%
              </div>
              
              {/* Quick action buttons */}
              <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
                isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
              }`}>
                <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-all group">
                  <HiHeart className="w-4 h-4 text-gray-500 group-hover:text-pink-500 transition-colors" />
                </button>
                <button className="w-8 h-8 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group">
                  <HiEye className="w-4 h-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
                </button>
              </div>
            </div>
            
            {/* Info Section */}
            <div className="flex-1 p-5 md:p-6">
              {/* Category */}
              <div className="mb-2">
                <span className="text-xs text-gold font-semibold uppercase tracking-wider">
                  {product.category || 'Luxury'}
                </span>
              </div>
              
              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 group-hover:text-gold transition-colors">
                {product.title}
              </h3>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-gold fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">{rating} ({reviewCount})</span>
              </div>
              
              {/* Description */}
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {product.description}
              </p>
              
              {/* Price and Action */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl md:text-3xl font-black gold-gradient bg-clip-text text-transparent">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ${(product.price * 1.2).toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">Free Shipping</p>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className={`relative overflow-hidden gold-gradient px-5 py-2.5 rounded-xl text-white font-semibold flex items-center gap-2 transition-all duration-300 ${
                    isHovered ? 'shadow-lg shadow-gold/30' : ''
                  } ${isAdding ? 'scale-95 opacity-75' : 'hover:scale-105'}`}
                >
                  <HiShoppingCart className={`w-5 h-5 transition-all duration-300 ${isAdding ? 'animate-bounce' : ''}`} />
                  <span>{isAdding ? 'Adding...' : 'Add to Cart'}</span>
                  
                  {/* Ripple effect */}
                  {isAdding && (
                    <span className="absolute inset-0 bg-white/30 animate-ping rounded-xl" />
                  )}
                </button>
              </div>
              
              {/* Stock status */}
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-gray-500 dark:text-gray-400">In Stock • Ready to Ship</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    )
  }
  
  // Grid View - Modern Card Design
  return (
    <Link to={`/product/${product.id}`} className="block group">
      <div className={`relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden transition-all duration-500 ${
        isHovered ? 'shadow-2xl -translate-y-2' : 'shadow-lg translate-y-0'
      } gold-border`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
        
        {/* Animated gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-gold/20 via-transparent to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
        
        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          {/* Loading skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse">
              <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600" />
            </div>
          )}
          
          <img 
            src={product.image} 
            alt={product.title}
            className={`w-full h-full object-contain p-5 transition-all duration-700 ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            } ${isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'}`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            <div className="gold-gradient text-white text-xs font-bold rounded-lg px-2 py-1 shadow-lg">
              -20%
            </div>
            <div className="bg-green-500 text-white text-xs font-bold rounded-lg px-2 py-1 shadow-lg">
              HOT
            </div>
          </div>
          
          {/* Quick action buttons */}
          <div className={`absolute bottom-3 left-3 right-3 flex justify-center gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}>
            <button className="flex-1 py-2 rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-white text-sm font-medium flex items-center justify-center gap-1 hover:bg-gold hover:text-white transition-all group">
              <HiHeart className="w-4 h-4" /> Wishlist
            </button>
            <button className="flex-1 py-2 rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-white text-sm font-medium flex items-center justify-center gap-1 hover:bg-gold hover:text-white transition-all group">
              <HiEye className="w-4 h-4" /> Quick View
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 relative">
          {/* Category */}
          <div className="mb-2">
            <span className="text-xs text-gold font-semibold uppercase tracking-wider">
              {product.category || 'Luxury'}
            </span>
          </div>
          
          {/* Title */}
          <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 min-h-[3rem] group-hover:text-gold transition-colors">
            {product.title}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'text-gold fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviewCount})</span>
          </div>
          
          {/* Price and Cart */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black gold-gradient bg-clip-text text-transparent">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-xs text-gray-400 line-through">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
              </div>
              <p className="text-[10px] text-green-600 dark:text-green-400">Free Shipping</p>
            </div>
            
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`relative w-10 h-10 rounded-xl gold-gradient flex items-center justify-center transition-all duration-300 ${
                isHovered ? 'shadow-lg shadow-gold/30' : ''
              } ${isAdding ? 'scale-90' : 'hover:scale-110'}`}
            >
              <HiShoppingCart className={`w-5 h-5 text-white transition-all duration-300 ${isAdding ? 'animate-bounce' : ''}`} />
              
              {/* Ripple effect */}
              {isAdding && (
                <span className="absolute inset-0 bg-white/30 animate-ping rounded-xl" />
              )}
            </button>
          </div>
          
          {/* Stock indicator */}
          <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-gray-100 dark:border-gray-700">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-gray-500 dark:text-gray-400">In Stock</span>
          </div>
        </div>
        
        {/* Bottom progress bar on hover */}
        <div className={`absolute bottom-0 left-0 right-0 h-0.5 gold-gradient transition-all duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
      </div>
    </Link>
  )
}

export default ProductCard