"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

export default function MyFavorites() {
  return (
    <div className="bg-[#fff8f5] min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">My Favorites</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="text-center py-20 bg-white rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 relative overflow-hidden">
            {/* Shimmer effect in background */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/5 to-transparent w-full h-full animate-shimmer pointer-events-none"></div>
            
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 bg-[#fff8f5] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-[#a13916]/10"
            >
              <svg className="w-12 h-12 text-[#a13916]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </motion.div>
            
            <h3 className="text-3xl font-playfair font-bold text-[#221a14] mb-3 relative z-10">No Favorites Yet</h3>
            <p className="text-[#8b716a] mb-8 max-w-md mx-auto relative z-10">Heart your favorite dishes on the menu so they appear here! Building your perfect meal is just a tap away.</p>
            
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-[#a13916] text-[#fff8f5] px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-all shadow-lg border-b-2 border-[#d4af37] relative z-10"
              >
                Browse Menu
              </motion.span>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
