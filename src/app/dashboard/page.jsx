"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const getStatusConfig = (status) => {
  switch (status) {
    case 'Pending':
      return { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', pulse: 'bg-yellow-400', icon: '⏳' };
    case 'Preparing':
      return { color: 'bg-orange-100 text-orange-800 border-orange-200', pulse: 'bg-orange-500', icon: '👨‍🍳' };
    case 'Out for Delivery':
      return { color: 'bg-blue-100 text-blue-800 border-blue-200', pulse: 'bg-blue-500', icon: '🚚' };
    case 'Delivered':
      return { color: 'bg-green-100 text-green-800 border-green-200', pulse: null, icon: '✅' };
    case 'Cancelled':
      return { color: 'bg-red-100 text-red-800 border-red-200', pulse: null, icon: '❌' };
    default:
      return { color: 'bg-gray-100 text-gray-800 border-gray-200', pulse: null, icon: '📦' };
  }
};

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated && data.user) {
          setUser(data.user);
        } else {
          router.push('/login');
        }
      })
      .catch(err => console.error(err));
  }, [router]);

  useEffect(() => {
    if (user) {
      fetch('/api/orders')
        .then(res => res.json())
        .then(data => {
          setOrders(data.data || []);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff8f5] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-2 block">Welcome Back</span>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916]">{user?.name}</h1>
          </div>
          <Link href="/menu">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-3 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37]"
            >
              Order Again
            </motion.span>
          </Link>
        </AnimatedSection>

        <AnimatedSection>
          <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-8">Order History</h2>
        </AnimatedSection>

        {orders.length === 0 ? (
          <AnimatedSection delay={0.2} className="bg-white p-12 rounded-[1.5rem] shadow-ambient text-center border border-[#d4af37]/10">
            <div className="text-5xl mb-4">🍽️</div>
            <h3 className="text-2xl font-playfair font-bold text-[#221a14] mb-2">No orders yet</h3>
            <p className="text-[#8b716a] mb-6">Explore our menu and experience organic luxury.</p>
            <Link href="/menu" className="text-[#a13916] font-bold hover:underline">View Menu →</Link>
          </AnimatedSection>
        ) : (
          <StaggerContainer className="space-y-6" staggerDelay={0.1}>
            {orders.map((order) => {
              const config = getStatusConfig(order.status);
              const isActive = ['Pending', 'Preparing', 'Out for Delivery'].includes(order.status);

              return (
                <StaggerItem key={order._id}>
                  <div className="bg-white p-6 md:p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 hover-lift group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                      
                      <div className="flex items-start md:items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#fcebe1] flex items-center justify-center text-xl shrink-0">
                          {config.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-bold text-[#8b716a] tracking-wider uppercase">Order #{order._id.slice(-6)}</span>
                            <span className={`px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-2 ${config.color}`}>
                              {config.pulse && (
                                <span className="relative flex h-2 w-2">
                                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${config.pulse}`}></span>
                                  <span className={`relative inline-flex rounded-full h-2 w-2 ${config.pulse}`}></span>
                                </span>
                              )}
                              {order.status}
                            </span>
                          </div>
                          <span className="text-sm text-[#8b716a]">
                            {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="block text-2xl font-bold text-[#c2512c]">₹{order.totalAmount.toFixed(2)}</span>
                        {isActive && (
                          <Link href={`/track-order?id=${order._id}`}>
                            <motion.span whileHover={{ x: 3 }} className="text-[#a13916] text-sm font-bold hover:underline inline-flex items-center gap-1 mt-1 cursor-pointer">
                              Track Order →
                            </motion.span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-[#8b716a]/10 pt-6">
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item, i) => (
                          <span key={i} className="px-3 py-1.5 bg-[#fff8f5] border border-[#d4af37]/20 rounded-lg text-sm text-[#57423b] font-medium">
                            <span className="text-[#a13916] font-bold mr-1">{item.quantity}x</span> {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </div>
    </div>
  );
}
