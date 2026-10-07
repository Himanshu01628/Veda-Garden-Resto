"use client";

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function BackButton({ label = 'Back' }) {
  const router = useRouter();

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      onClick={() => router.back()}
      className="group flex items-center gap-2 text-[#8b716a] hover:text-[#a13916] transition-colors mb-6 font-montserrat text-sm font-bold uppercase tracking-wider"
    >
      <div className="w-8 h-8 rounded-full bg-[#fcebe1] flex items-center justify-center group-hover:bg-[#a13916] group-hover:text-white transition-colors overflow-hidden">
        <motion.svg 
          initial={{ x: 0 }}
          whileHover={{ x: -3 }}
          className="w-4 h-4" 
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </motion.svg>
      </div>
      {label}
    </motion.button>
  );
}
