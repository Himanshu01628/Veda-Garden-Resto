"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MobileMenu from './MobileMenu';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Menu', href: '/menu' },
  { name: 'About', href: '/about' },
  { name: 'Reservations', href: '/reservations' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  let totalItems = 0;
  try {
    const cart = useCart();
    totalItems = cart.totalItems;
  } catch (e) {
    totalItems = 0;
  }

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) setUser(data.user);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#fff8f5]/95 backdrop-blur-xl shadow-elevated border-b border-[#d4af37]/20'
            : 'bg-[#fff8f5]/80 backdrop-blur-md border-b border-[#d4af37]/10'
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold font-playfair text-[#a13916] hover:text-[#c2512c] transition-colors relative group">
            Veda Garden
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#d4af37] rounded-full group-hover:w-full transition-all duration-300"></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center text-[#221a14] font-montserrat text-sm uppercase tracking-widest font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 nav-underline transition-colors duration-300 ${
                  pathname === link.href
                    ? 'text-[#a13916] active'
                    : 'hover:text-[#a13916]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {!loading && (
              user ? (
                <Link href="/account" className="hidden md:flex items-center gap-2 text-[#221a14] font-montserrat text-sm font-semibold hover:text-[#a13916] transition-colors group">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 bg-gradient-to-br from-[#d4af37]/30 to-[#a13916]/20 rounded-full flex items-center justify-center text-[#a13916] border border-[#d4af37]/50 font-bold"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </motion.div>
                  <span className="group-hover:text-[#a13916]">Profile</span>
                </Link>
              ) : (
                <Link href="/login" className="hidden md:block text-[#221a14] font-montserrat text-sm font-semibold hover:text-[#a13916] transition-colors">
                  Login
                </Link>
              )
            )}

            {/* Cart Button */}
            <Link href="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#a13916] text-[#fff8f5] px-6 py-2.5 rounded-full font-montserrat text-sm font-semibold border-b-2 border-[#d4af37] hover:bg-[#c2512c] transition-colors shadow-lg"
              >
                Cart
                <AnimatePresence mode="wait">
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-1"
                  >
                    ({totalItems})
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full bg-[#fcebe1] text-[#a13916] hover:bg-[#a13916] hover:text-white transition-colors"
              aria-label="Open menu"
            >
              <span className="w-5 h-0.5 bg-current rounded-full transition-transform"></span>
              <span className="w-4 h-0.5 bg-current rounded-full transition-transform"></span>
              <span className="w-5 h-0.5 bg-current rounded-full transition-transform"></span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
