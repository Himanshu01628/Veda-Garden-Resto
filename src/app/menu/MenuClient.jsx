"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AddToCartButton from '@/components/AddToCartButton';
import DishModal from '@/components/DishModal';
import AnimatedSection from '@/components/AnimatedSection';

const categories = ['All', 'Starters', 'Mains', 'Desserts'];

export default function MenuClient({ dishes, isLoggedIn }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const filteredDishes = dishes.filter((dish) => {
    const matchCategory = activeCategory === 'All' || dish.category === activeCategory;
    const matchSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">A La Carte</span>
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-[#a13916] mb-6">Our Menu</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full mb-8"></div>

          {isLoggedIn && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block bg-[#5d7f13]/10 border border-[#5d7f13]/30 text-[#476500] px-6 py-3 rounded-full font-bold shadow-sm"
            >
              🎉 Login Bonus Applied! You get 10% off the entire menu.
            </motion.div>
          )}
        </AnimatedSection>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex gap-2 bg-white rounded-full p-1.5 shadow-ambient border border-[#d4af37]/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="relative px-6 py-2.5 rounded-full font-montserrat text-sm font-semibold transition-colors z-10"
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-[#a13916] rounded-full"
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                  />
                )}
                <span className={`relative z-10 ${activeCategory === cat ? 'text-white' : 'text-[#57423b] hover:text-[#a13916]'}`}>
                  {cat}
                </span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <motion.div
              animate={{ width: searchOpen ? 280 : 44 }}
              transition={{ duration: 0.3 }}
              className="h-11 bg-white rounded-full shadow-ambient border border-[#d4af37]/10 flex items-center overflow-hidden"
            >
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-11 h-11 flex items-center justify-center shrink-0 text-[#8b716a] hover:text-[#a13916] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              {searchOpen && (
                <motion.input
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  type="text"
                  placeholder="Search dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 pr-4 bg-transparent outline-none text-sm text-[#221a14] placeholder:text-[#8b716a]/60"
                  autoFocus
                />
              )}
            </motion.div>
          </div>
        </div>

        {/* Dishes Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish, i) => (
              <motion.div
                key={dish._id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white rounded-[1.5rem] overflow-hidden shadow-ambient group border border-[#d4af37]/10 flex flex-col card-hover"
              >
                <div
                  className="h-56 overflow-hidden relative cursor-pointer"
                  onClick={() => setSelectedDish(dish)}
                >
                  <img
                    src={dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* View details overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/90 backdrop-blur-md text-[#a13916] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                      View Details
                    </span>
                  </div>

                  <div className="absolute top-4 left-4 flex gap-2">
                    {dish.isVegetarian && (
                      <span className="bg-[#5d7f13]/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        Vegetarian
                      </span>
                    )}
                    {dish.isBestSeller && (
                      <span className="bg-[#d4af37]/90 backdrop-blur-md text-[#221a14] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm animate-shimmer">
                        Best Seller
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#8b716a] block mb-2">{dish.category}</span>
                      <h3 className="text-2xl font-playfair font-bold text-[#221a14]">{dish.name}</h3>
                    </div>
                    <div className="flex flex-col items-end">
                      {dish.originalPrice && (
                        <span className="text-sm line-through text-[#8b716a]">₹{dish.originalPrice.toFixed(2)}</span>
                      )}
                      <span className="text-xl font-bold text-[#c2512c] font-montserrat">₹{dish.price.toFixed(2)}</span>
                    </div>
                  </div>

                  <p className="text-[#57423b] mb-8 font-light leading-relaxed flex-1 line-clamp-2">
                    {dish.description}
                  </p>

                  <AddToCartButton dish={dish} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredDishes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-[#8b716a] text-lg">No dishes found matching your search.</p>
          </motion.div>
        )}
      </div>

      {/* Dish Detail Modal */}
      <DishModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
