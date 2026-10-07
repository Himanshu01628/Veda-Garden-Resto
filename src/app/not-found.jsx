"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

export default function NotFound() {
  return (
    <div className="bg-[#fff8f5] min-h-[calc(100vh-5rem)] flex items-center justify-center py-16 relative overflow-hidden">
      {/* Floating background shapes */}
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-10, 10, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-[#a13916]/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 max-w-2xl relative z-10 text-center">
        <AnimatedSection>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.1 }}
            className="text-[10rem] md:text-[15rem] leading-none font-playfair font-bold text-[#d4af37]/20 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"
          >
            404
          </motion.div>
          
          <div className="w-24 h-24 bg-gradient-to-br from-[#a13916] to-[#c2512c] rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Page Not Found</h1>
          <p className="text-[#8b716a] text-lg mb-10 max-w-md mx-auto">
            It looks like this dish isn't on the menu. The page you are looking for might have been removed or is temporarily unavailable.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37]"
              >
                Return Home
              </motion.span>
            </Link>
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-transparent text-[#a13916] border-2 border-[#a13916] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#a13916]/5 transition-colors"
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
