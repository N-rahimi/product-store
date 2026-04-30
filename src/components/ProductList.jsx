import React, { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { useProducts } from '../hooks/useProducts'
import { useSettings } from '../context/SettingsContext'
import { HiRefresh, HiFilter, HiSortAscending, HiSortDescending } from 'react-icons/hi'

const ProductList = () => {
  const { data: products, isLoading, error, refetch } = useProducts()
  const { settings } = useSettings()
  const [sortBy, setSortBy] = useState('default')
  const [sortOrder, setSortOrder] = useState('asc')
  const [showFilters, setShowFilters] = useState(false)

  // Sort products
  const getSortedProducts = (productsToSort) => {
    if (!productsToSort) return []
    
    let sorted = [...productsToSort]
    
    switch(sortBy) {
      case 'price':
        sorted.sort((a, b) => sortOrder === 'asc' ? a.price - b.price : b.price - a.price)
        break
      case 'name':
        sorted.sort((a, b) => sortOrder === 'asc' 
          ? a.title.localeCompare(b.title) 
          : b.title.localeCompare(a.title))
        break
      case 'rating':
        sorted.sort((a, b) => sortOrder === 'asc' 
          ? (a.rating?.rate || 0) - (b.rating?.rate || 0)
          : (b.rating?.rate || 0) - (a.rating?.rate || 0))
        break
      default:
        break
    }
    return sorted
  }

  const filteredProducts = settings.selectedCategory === 'all' 
    ? products 
    : products?.filter(p => p.category === settings.selectedCategory)
  
  const sortedProducts = getSortedProducts(filteredProducts)

  // Loading Skeleton Component
  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {[...Array(8)].map((_, i) => (
        <div 
          key={i} 
          className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg animate-pulse"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          {/* Image skeleton */}
          <div className="h-48 sm:h-56 md:h-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer" />
          </div>
          
          {/* Content skeleton */}
          <div className="p-4">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg mb-2 w-1/3" />
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3 w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg mb-2 w-full" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 w-2/3" />
            <div className="flex items-center justify-between">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-20" />
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  // Error Component
  const ErrorDisplay = () => (
    <div className="text-center py-16 sm:py-24">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/20 mb-6 animate-bounce">
        <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
        Oops! Something went wrong
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
        Failed to load products. Please check your connection and try again.
      </p>
      <button 
        onClick={() => refetch()} 
        className="inline-flex items-center gap-2 gold-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
      >
        <HiRefresh className="w-5 h-5 animate-spin-slow" />
        Try Again
      </button>
    </div>
  )

  // Empty State Component
  const EmptyState = () => (
    <div className="text-center py-16 sm:py-24">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 mb-6 animate-float">
        <HiFilter className="w-10 h-10 text-gold" />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
        No Products Found
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        No products found in "{settings.selectedCategory}" category.
      </p>
      <button 
        onClick={() => window.dispatchEvent(new Event('resetCategory'))}
        className="gold-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300"
      >
        Clear Filters
      </button>
    </div>
  )

  if (isLoading) return <LoadingSkeleton />
  if (error) return <ErrorDisplay />
  if (!sortedProducts?.length) return <EmptyState />

  return (
    <div className="space-y-6">
      {/* Header with stats and sorting */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        {/* Results count */}
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 gold-gradient rounded-full" />
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">Showing</span>
            <span className="text-lg font-bold gold-gradient bg-clip-text text-transparent ml-2">
              {sortedProducts.length}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">products</span>
          </div>
          
          {/* Animated badge */}
          <div className="ml-3 px-2 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold animate-pulse">
            {settings.selectedCategory !== 'all' ? settings.selectedCategory : 'All Collections'}
          </div>
        </div>
        
        {/* Sort controls */}
        <div className="flex items-center gap-3">
          {/* Sort by dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 pr-10 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:border-gold transition-all cursor-pointer"
            >
              <option value="default">Default</option>
              <option value="price">Price</option>
              <option value="name">Name</option>
              <option value="rating">Rating</option>
            </select>
            <HiSortAscending className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          
          {/* Sort order button */}
          {sortBy !== 'default' && (
            <button
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="p-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gold transition-all group"
            >
              {sortOrder === 'asc' ? (
                <HiSortAscending className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-gold transition-colors" />
              ) : (
                <HiSortDescending className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-gold transition-colors" />
              )}
            </button>
          )}
        </div>
      </div>
      
      {/* Products Grid/List */}
      <div className={`transition-all duration-500 ${
        settings.viewMode === 'grid' 
          ? "grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
          : "flex flex-col gap-5"
      }`}>
        {sortedProducts.map((product, index) => (
          <div
            key={product.id}
            style={{ animationDelay: `${index * 0.05}s` }}
            className="animate-fade-in-up"
          >
            <ProductCard 
              product={product} 
              viewMode={settings.viewMode}
            />
          </div>
        ))}
      </div>
      
      {/* Load more indicator (optional) */}
      {sortedProducts.length > 0 && (
        <div className="text-center pt-8">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="w-1 h-1 rounded-full bg-gold animate-pulse" />
            <span>End of collection</span>
            <div className="w-1 h-1 rounded-full bg-gold animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductList