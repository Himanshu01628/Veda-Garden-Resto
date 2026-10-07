"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import toast from 'react-hot-toast';

export default function AccountHub() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast.success('Logged out successfully');
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error('Failed to log out');
    }
  };

  const links = [
    { name: 'Order History', href: '/dashboard', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'from-[#a13916] to-[#c2512c]' },
    { name: 'Saved Addresses', href: '/saved-addresses', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', color: 'from-[#5d7f13] to-[#476500]' },
    { name: 'My Favorites', href: '/my-favorites', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', color: 'from-[#c2512c] to-[#e06040]' },
    { name: 'Rewards & Wallet', href: '/rewards', icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', color: 'from-[#d4af37] to-[#c49d20]' },
    { name: 'Settings', href: '/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', color: 'from-[#8b716a] to-[#6b5549]' },
  ];

  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Portal</span>
          <h1 className="text-5xl font-playfair font-bold text-[#a13916] mb-6">My Account</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" staggerDelay={0.1}>
          {links.map((link, idx) => (
            <StaggerItem key={idx}>
              <Link href={link.href}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 flex flex-col items-center text-center group cursor-pointer h-full"
                >
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={link.icon} />
                    </svg>
                  </motion.div>
                  <h3 className="text-lg font-playfair font-bold text-[#221a14] group-hover:text-[#a13916] transition-colors">{link.name}</h3>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#a13916] border-2 border-[#a13916] px-8 py-3 rounded-full hover:bg-[#a13916] hover:text-white transition-all font-semibold"
          >
            Log Out
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
