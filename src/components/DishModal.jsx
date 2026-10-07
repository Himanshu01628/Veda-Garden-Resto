"use client";

import { motion, AnimatePresence } from 'framer-motion';
import AddToCartButton from './AddToCartButton';

export default function DishModal({ dish, isOpen, onClose }) {
  if (!dish) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="bg-white rounded-[2rem] overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto border border-[#d4af37]/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                {/* Close button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-[#221a14] hover:bg-white transition-colors shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>

                {/* Badges */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {dish.isVegetarian && (
                    <span className="bg-[#5d7f13]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Vegetarian
                    </span>
                  )}
                  {dish.isBestSeller && (
                    <span className="bg-[#d4af37]/90 backdrop-blur-md text-[#221a14] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-shimmer">
                      Best Seller
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#8b716a] block mb-2">{dish.category}</span>
                    <h2 className="text-3xl font-playfair font-bold text-[#221a14]">{dish.name}</h2>
                  </div>
                  <div className="text-right">
                    {dish.originalPrice && (
                      <span className="text-sm line-through text-[#8b716a] block">₹{dish.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="text-2xl font-bold text-[#c2512c]">₹{dish.price.toFixed(2)}</span>
                  </div>
                </div>

                <p className="text-[#57423b] leading-relaxed mb-6 font-light">
                  {dish.description}
                </p>

                {/* Dietary info tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="px-3 py-1 bg-[#fff8f5] text-[#57423b] text-xs font-semibold rounded-full border border-[#d4af37]/20">🍃 Plant-Based</span>
                  <span className="px-3 py-1 bg-[#fff8f5] text-[#57423b] text-xs font-semibold rounded-full border border-[#d4af37]/20">🌾 Fresh Ingredients</span>
                  {dish.isVegetarian && (
                    <span className="px-3 py-1 bg-[#fff8f5] text-[#57423b] text-xs font-semibold rounded-full border border-[#d4af37]/20">🥬 100% Vegetarian</span>
                  )}
                </div>

                <AddToCartButton dish={dish} />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
