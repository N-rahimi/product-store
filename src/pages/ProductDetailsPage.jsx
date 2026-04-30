import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useProduct } from '../hooks/useProducts'
import { 
  HiShoppingCart, HiArrowLeft, HiStar, HiHeart, 
  HiShare, HiShieldCheck, HiTruck, HiRefresh,
  HiCheck, HiMinus, HiPlus
} from 'react-icons/hi'
import { addItem } from '../store/cartSlice'
import toast from 'react-hot-toast'

const ProductDetailsPage = () => {
  const { id } = useParams()
  const { data: product, isLoading, error } = useProduct(id)
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Random rating between 4 and 5
  const rating = (4 + Math.random()).toFixed(1)
  const reviewCount = Math.floor(Math.random() * 500) + 100

  const handleAddToCart = () => {
    setIsAdding(true)
    for (let i = 0; i < quantity; i++) {
      dispatch(addItem({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }))
    }
    setTimeout(() => {
      setIsAdding(false)
      toast.success(`${quantity} × ${product.title.substring(0, 30)}... added to cart`)
    }, 500)
  }

  const increaseQuantity = () => setQuantity(prev => Math.min(prev + 1, 10))
  const decreaseQuantity = () => setQuantity(prev => Math.max(prev - 1, 1))

  // Loading Skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-6" />
            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 bg-gray-50 dark:bg-gray-900">
                  <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-2xl" />
                </div>
                <div className="p-8 space-y-4">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                  <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                  <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Error State
  if (error || !product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <HiRefresh className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 gold-gradient px-6 py-3 rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <HiArrowLeft /> Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-champagne/20 to-transparent dark:from-gray-900/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-6 animate-fade-in-up">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gold transition-colors group"
          >
            <HiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to products</span>
          </Link>
        </div>
        
        {/* Main Product Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl gold-border overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Image Gallery */}
            <div className="p-6 sm:p-8">
              <div className="relative group">
                {/* Main Image */}
                <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-96 object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 gold-gradient text-white text-xs font-bold rounded-lg px-3 py-1.5 shadow-lg">
                    -20%
                  </div>
                  
                  {/* Wishlist Button */}
                  <button
                    onClick={() => {
                      setIsWishlisted(!isWishlisted)
                      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
                    }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm flex items-center justify-center hover:bg-gold/20 transition-all group"
                  >
                    <HiHeart className={`w-5 h-5 transition-all ${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-500 group-hover:text-red-500'}`} />
                  </button>
                </div>
                
                {/* Thumbnail Images (placeholder) */}
                <div className="flex gap-3 mt-4 justify-center">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === idx ? 'border-gold shadow-lg' : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <img 
                        src={product.image} 
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Product Details */}
            <div className="p-6 sm:p-8">
              {/* Category */}
              <div className="mb-4">
                <span className="text-xs text-gold font-semibold uppercase tracking-wider bg-gold/10 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              
              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-4 leading-tight">
                {product.title}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <HiStar key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-gold fill-current' : 'text-gray-300 dark:text-gray-600'}`} />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-semibold text-gray-800 dark:text-white">{rating}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">({reviewCount} reviews)</span>
                </div>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-700" />
                <span className="text-sm text-green-600 dark:text-green-400">In Stock</span>
              </div>
              
              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl font-black gold-gradient bg-clip-text text-transparent">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-lg text-gray-400 line-through">
                    ${(product.price * 1.2).toFixed(2)}
                  </span>
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold rounded-lg">
                    SAVE 20%
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Inclusive of all taxes
                </p>
              </div>
              
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-2">Description</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {product.description}
                </p>
              </div>
              
              {/* Quantity Selector */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white mb-3">Quantity</h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-900 rounded-xl p-1">
                    <button
                      onClick={decreaseQuantity}
                      disabled={quantity <= 1}
                      className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all disabled:opacity-50"
                    >
                      <HiMinus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                    <span className="w-12 text-center font-semibold text-gray-800 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      disabled={quantity >= 10}
                      className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all disabled:opacity-50"
                    >
                      <HiPlus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {quantity === 10 ? 'Maximum quantity reached' : `${10 - quantity} items remaining`}
                  </p>
                </div>
              </div>
              
              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="relative w-full gold-gradient py-4 rounded-xl text-white font-semibold flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] disabled:opacity-75 group mb-4"
              >
                {isAdding ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Adding to Cart...
                  </>
                ) : (
                  <>
                    <HiShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Add to Cart - ${(product.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
              
              {/* Additional Actions */}
              <div className="flex gap-3 mb-6">
                <button className="flex-1 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-medium flex items-center justify-center gap-2 hover:border-gold hover:text-gold transition-all group">
                  <HiHeart className="w-4 h-4" />
                  Wishlist
                </button>
                <button className="flex-1 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 font-medium flex items-center justify-center gap-2 hover:border-gold hover:text-gold transition-all group">
                  <HiShare className="w-4 h-4" />
                  Share
                </button>
              </div>
              
              {/* Product Features */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <HiTruck className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Free Shipping</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <HiRefresh className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">30-Day Returns</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Easy returns policy</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <HiShieldCheck className="w-4 h-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Secure Checkout</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">256-bit SSL encryption</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Products Section (Optional) */}
        <div className="mt-16 animate-fade-in-up-delayed">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              <span className="text-gray-800 dark:text-white">You May Also</span>
              <span className="gold-gradient bg-clip-text text-transparent"> Like</span>
            </h2>
            <div className="w-20 h-1 gold-gradient rounded-full mx-auto" />
          </div>
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">More products from this category coming soon...</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-gold hover:underline mt-2"
            >
              Browse All Products <HiArrowLeft className="rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsPage