"use client";
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalAmount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#fff8f5] flex flex-col items-center justify-center p-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 bg-[#fcebe1] rounded-full flex items-center justify-center mb-6 border border-[#d4af37]/30 mx-auto"
          >
            <span className="text-4xl">🛒</span>
          </motion.div>
          <h2 className="text-3xl font-playfair font-bold text-[#a13916] mb-4">Your Cart is Empty</h2>
          <p className="text-[#57423b] mb-8 max-w-md">Looks like you haven&apos;t added any of our exquisite dishes to your cart yet.</p>
          <Link href="/menu">
            <motion.span
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37]"
            >
              Browse Menu
            </motion.span>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <AnimatedSection>
          <h1 className="text-4xl font-playfair font-bold text-[#a13916] mb-12">Your Order</h1>
        </AnimatedSection>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            <AnimatePresence mode="popLayout">
              {cartItems.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white p-6 rounded-[1.5rem] shadow-ambient flex flex-col sm:flex-row items-center gap-6 border border-[#d4af37]/10 hover-lift"
                >
                  <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded-xl" />
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-playfair font-bold text-[#221a14] mb-2">{item.name}</h3>
                    <p className="text-[#8b716a] text-sm mb-4">{item.category}</p>
                    <span className="text-lg font-bold text-[#c2512c]">₹{item.price.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-[#fff1e9] rounded-full border border-[#d4af37]/30 p-1">
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#a13916] font-bold transition-colors"
                      >
                        -
                      </motion.button>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={item.quantity}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="w-10 text-center font-bold text-[#221a14]"
                        >
                          {item.quantity}
                        </motion.span>
                      </AnimatePresence>
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#a13916] font-bold transition-colors"
                      >
                        +
                      </motion.button>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item._id)}
                      className="text-[#ba1a1a] p-2 hover:bg-[#ffdad6] rounded-full transition-colors"
                      title="Remove"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:w-[400px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 sticky top-28"
            >
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 text-[#57423b] font-montserrat">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#221a14]">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span className="font-semibold text-[#221a14]">₹{(totalAmount * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-[#221a14]">₹50.00</span>
                </div>
              </div>

              <div className="border-t border-[#8b716a]/20 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-[#221a14]">Total</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={totalAmount}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="text-2xl font-bold text-[#c2512c]"
                    >
                      ₹{(totalAmount * 1.08 + 50).toFixed(2)}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <Link href="/checkout">
                <motion.span
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="block text-center w-full bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37]"
                >
                  Proceed to Checkout
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
