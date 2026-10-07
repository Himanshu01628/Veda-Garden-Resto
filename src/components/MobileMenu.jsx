"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Menu', href: '/menu' },
  { name: 'About', href: '/about' },
  { name: 'Reservations', href: '/reservations' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function MobileMenu({ isOpen, onClose }) {
  const pathname = usePathname();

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
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-[80%] max-w-sm h-full bg-[#fff8f5] z-[70] shadow-2xl"
          >
            {/* Close Button */}
            <div className="flex justify-between items-center p-6 border-b border-[#d4af37]/20">
              <span className="text-xl font-playfair font-bold text-[#a13916]">
                Veda Garden
              </span>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fcebe1] text-[#a13916] hover:bg-[#a13916] hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nav Links */}
            <nav className="p-6">
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
                }}
                className="space-y-1"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      visible: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`block py-3 px-4 rounded-xl text-lg font-montserrat font-semibold transition-all ${
                        pathname === link.href
                          ? 'bg-[#a13916] text-white'
                          : 'text-[#221a14] hover:bg-[#fcebe1] hover:text-[#a13916]'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            {/* Bottom Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#d4af37]/20 space-y-3">
              <Link
                href="/login"
                onClick={onClose}
                className="block text-center w-full py-3 rounded-full border-2 border-[#a13916] text-[#a13916] font-montserrat font-bold text-sm hover:bg-[#a13916] hover:text-white transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/cart"
                onClick={onClose}
                className="block text-center w-full py-3 rounded-full bg-[#a13916] text-white font-montserrat font-bold text-sm border-b-2 border-[#d4af37] hover:bg-[#c2512c] transition-all"
              >
                View Cart
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
