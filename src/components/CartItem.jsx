import React from 'react'
import { useDispatch } from 'react-redux'
import { HiPlus, HiMinus, HiTrash } from 'react-icons/hi'
import { increaseQuantity, decreaseQuantity, removeItem } from '../store/cartSlice'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()
  
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl gold-border">
      <img 
        src={item.image} 
        alt={item.title}
        className="w-20 h-20 object-contain bg-gray-50 dark:bg-gray-900 rounded-lg p-2"
      />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-1">
          {item.title}
        </h3>
        <p className="text-gold font-bold">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => dispatch(decreaseQuantity(item.id))}
          className="p-1 rounded-full hover:bg-gold/20 transition-all"
        >
          <HiMinus className="w-5 h-5 text-deep-gold dark:text-gold" />
        </button>
        <span className="font-semibold w-8 text-center">{item.quantity}</span>
        <button
          onClick={() => dispatch(increaseQuantity(item.id))}
          className="p-1 rounded-full hover:bg-gold/20 transition-all"
        >
          <HiPlus className="w-5 h-5 text-deep-gold dark:text-gold" />
        </button>
        <button
          onClick={() => dispatch(removeItem(item.id))}
          className="p-1 rounded-full hover:bg-red-500/20 transition-all ml-2"
        >
          <HiTrash className="w-5 h-5 text-red-500" />
        </button>
      </div>
      <div className="w-24 text-right">
        <span className="font-bold gold-gradient bg-clip-text text-transparent">
          ${item.totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  )
}

export default CartItem