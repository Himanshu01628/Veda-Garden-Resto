"use client";
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function AddToCartButton({ dish }) {
  const { cartItems, addToCart, removeFromCart } = useCart();
  const [flyAway, setFlyAway] = useState(false);

  const inCart = cartItems.some(item => item._id === dish._id);

  const handleToggle = () => {
    if (inCart) {
      removeFromCart(dish._id);
      toast.success('Removed from cart');
    } else {
      addToCart(dish);
      setFlyAway(true);
      setTimeout(() => setFlyAway(false), 600);
      toast.success(`${dish.name} added to cart!`);
    }
  };

  return (
    <div className="relative">
      {/* Flying +1 indicator */}
      <AnimatePresence>
        {flyAway && (
          <motion.span
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 0, y: -30, scale: 1.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute -top-2 right-4 text-[#5d7f13] font-bold text-lg pointer-events-none z-10"
          >
            +1
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleToggle}
        whileTap={{ scale: 0.92 }}
        whileHover={{ y: -3 }}
        className={`w-full py-3.5 rounded-full font-montserrat text-sm font-bold tracking-wider transition-all shadow-lg border-b-2 btn-press flex items-center justify-center gap-2 ${
          inCart
            ? 'bg-[#5d7f13] text-white border-[#476500] hover:bg-red-600 hover:border-red-800'
            : 'bg-[#a13916] text-[#fff8f5] hover:bg-[#c2512c] border-[#d4af37]'
        }`}
      >
        <AnimatePresence mode="wait">
          {inCart ? (
            <motion.span
              key="remove"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              Remove from Cart
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              Add to Cart
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
