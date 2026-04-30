import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { 
  HiShoppingCart, HiTrash, HiArrowLeft, 
  HiShieldCheck, HiTruck, HiCreditCard, HiSparkles,
  HiCurrencyDollar, HiTag, HiCheck
} from 'react-icons/hi'
import { FaGift, FaWallet } from 'react-icons/fa'
import CartItem from '../components/CartItem'
import { clearCart } from '../store/cartSlice'
import toast from 'react-hot-toast'

const CartPage = () => {
  const { items, totalQuantity, totalPrice } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [isApplying, setIsApplying] = useState(false)
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  // Calculate savings
  const originalTotal = totalPrice * 1.2
  const savings = originalTotal - totalPrice
  const finalTotal = totalPrice * (1 - discount / 100)

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'golden20') {
      setIsApplying(true)
      setTimeout(() => {
        setDiscount(20)
        setIsApplying(false)
        toast.success('🎉 Promo code applied! 20% discount')
      }, 500)
    } else if (promoCode.toLowerCase() === 'welcome10') {
      setIsApplying(true)
      setTimeout(() => {
        setDiscount(10)
        setIsApplying(false)
        toast.success('🎉 Welcome discount applied! 10% off')
      }, 500)
    } else if (promoCode) {
      toast.error('Invalid promo code. Try GOLDEN20 or WELCOME10')
    }
  }

  const handleClearCart = () => {
    toast.custom((t) => (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-4 flex items-center gap-4 border-2 border-red-500/30 animate-fade-in-up min-w-[300px]">
        <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
          <HiTrash className="w-6 h-6 text-red-500" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-gray-800 dark:text-white">Clear Cart?</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">This action cannot be undone</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              dispatch(clearCart())
              toast.dismiss(t.id)
              toast.success('Cart cleared successfully')
            }}
            className="px-3 py-1.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition-all"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-3 py-1.5 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-300 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 5000 })
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    setTimeout(() => {
      setIsCheckingOut(false)
      toast.success('🎉 Order placed successfully! Thank you for shopping with us!')
      dispatch(clearCart())
    }, 2000)
  }

  // Empty Cart Component
  const EmptyCart = () => (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-gradient-to-b from-champagne/20 to-transparent dark:from-gray-900/20">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-gold/20 rounded-full animate-ping" style={{ animationDuration: '1.5s' }} />
          <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 w-32 h-32 rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
            <HiShoppingCart className="w-16 h-16 text-gold animate-float" />
          </div>
        </div>
        
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-3">
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Looks like you haven't added any items to your cart yet. 
          Start exploring our luxury collection!
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['Free Shipping', '30-Day Returns', 'Secure Checkout', '24/7 Support'].map(feature => (
            <span key={feature} className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 flex items-center gap-1">
              <HiCheck className="w-3 h-3 text-green-500" />
              {feature}
            </span>
          ))}
        </div>
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 gold-gradient px-8 py-3.5 rounded-xl text-white font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 group"
        >
          <HiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Continue Shopping
        </Link>
      </div>
    </div>
  )

  if (items.length === 0) {
    return <EmptyCart />
  }

  return (
    <div className="min-h-screen pt-20 pb-12 bg-gradient-to-b from-champagne/20 to-transparent dark:from-gray-900/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-fade-in-up">
          <div className="flex items-center gap-3">
            <div className="gold-gradient w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg animate-float">
              <HiShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold gold-gradient bg-clip-text text-transparent">
                Shopping Cart
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                You have <span className="font-bold text-gold">{totalQuantity}</span> {totalQuantity === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>
          </div>
          
          <button
            onClick={handleClearCart}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-300 group"
          >
            <HiTrash className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Clear Cart</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Cart Items Section */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="animate-fade-in-up"
              >
                <CartItem item={item} />
              </div>
            ))}
            
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gold transition-all duration-300 group mt-4"
            >
              <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-gold/20 transition-all">
                <HiArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </div>
              <span className="text-sm font-medium">Continue Shopping</span>
            </Link>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              
              {/* Summary Card */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl gold-border overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200 dark:border-gray-700">
                    <div className="w-8 h-8 rounded-xl bg-gold/10 flex items-center justify-center">
                      <FaWallet className="w-4 h-4 text-gold" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">
                      Order Summary
                    </h2>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
                      <span className="text-sm">Subtotal ({totalQuantity} items)</span>
                      <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-green-600 dark:text-green-400">
                      <span className="text-sm">Discount (20% off)</span>
                      <span className="font-semibold">-${savings.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
                      <span className="text-sm">Shipping</span>
                      <span className="text-green-500 font-semibold flex items-center gap-1">
                        <HiTruck className="w-3 h-3" /> Free
                      </span>
                    </div>
                    
                    {discount > 0 && (
                      <div className="flex justify-between items-center text-gold font-semibold bg-gold/5 p-2 rounded-lg">
                        <span className="text-sm">Promo Discount ({discount}%)</span>
                        <span>-${(totalPrice * discount / 100).toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-base font-bold text-gray-800 dark:text-white">Total</span>
                        <div className="text-right">
                          <span className="text-xs text-gray-400 line-through block">
                            ${originalTotal.toFixed(2)}
                          </span>
                          <span className="text-2xl font-black gold-gradient bg-clip-text text-transparent">
                            ${finalTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Promo Code Section */}
                <div className="px-5 sm:px-6 pb-4">
                  <div className="relative">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <HiTag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="Enter promo code"
                          className="w-full pl-9 pr-3 py-2.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:border-gold focus:outline-none transition-all text-sm"
                        />
                      </div>
                      <button
                        onClick={handleApplyPromo}
                        disabled={isApplying || !promoCode}
                        className="gold-gradient px-5 py-2.5 rounded-xl text-white text-sm font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isApplying ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          'Apply'
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-1">
                      <HiSparkles className="w-3 h-3 text-gold" />
                      Try "GOLDEN20" for 20% off or "WELCOME10" for 10% off!
                    </p>
                  </div>
                </div>
                
                {/* Checkout Button */}
                <div className="p-5 sm:p-6 pt-0">
                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="relative w-full gold-gradient py-3.5 rounded-xl text-white font-semibold hover:shadow-xl transition-all duration-300 overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isCheckingOut ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <HiCreditCard className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          Proceed to Checkout
                        </>
                      )}
                    </span>
                    <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </button>
                </div>
              </div>
              
              {/* Trust Badges */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 gold-border hover:shadow-lg transition-all duration-300">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="group cursor-pointer">
                    <div className="w-10 h-10 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-2 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                      <HiTruck className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Free Shipping</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">On all orders</p>
                  </div>
                  <div className="group cursor-pointer">
                    <div className="w-10 h-10 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-2 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                      <HiShieldCheck className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Secure Payment</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">256-bit SSL</p>
                  </div>
                  <div className="group cursor-pointer">
                    <div className="w-10 h-10 mx-auto bg-gold/10 rounded-full flex items-center justify-center mb-2 group-hover:bg-gold/20 transition-all group-hover:scale-110 duration-300">
                      <FaGift className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Gift Wrap</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Available</p>
                  </div>
                </div>
              </div>
              
              {/* Savings Banner */}
              {savings > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800 animate-pulse-gold">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <HiSparkles className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-green-700 dark:text-green-400">
                        You're saving ${savings.toFixed(2)}!
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-500">
                        Complete your purchase to lock in these savings
                      </p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Delivery Estimate */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 gold-border text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  🚚 Estimated delivery: <span className="font-semibold text-gold">3-5 business days</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage