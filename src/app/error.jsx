"use client";
import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="bg-[#fff8f5] min-h-[calc(100vh-5rem)] flex items-center justify-center py-16 relative overflow-hidden">
      {/* Floating background shapes */}
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-10, 10, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-10 w-72 h-72 bg-[#c2512c]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-[#a13916]/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 max-w-2xl relative z-10 text-center">
        <AnimatedSection>
          <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-[#a13916] rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Oops! Something went wrong.</h1>
          <p className="text-[#8b716a] text-lg mb-10 max-w-md mx-auto">
            We're sorry, but something unexpectedly broke in the kitchen. Our developers have been notified.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              onClick={() => reset()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37]"
            >
              Try Again
            </motion.button>
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-transparent text-[#a13916] border-2 border-[#a13916] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#a13916]/5 transition-colors"
              >
                Return Home
              </motion.span>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
