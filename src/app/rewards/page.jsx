"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import AnimatedCounter from '@/components/AnimatedCounter';
import toast from 'react-hot-toast';

export default function Rewards() {
  const router = useRouter();
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [addingFunds, setAddingFunds] = useState(false);
  const [amount, setAmount] = useState('');

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated && data.user) {
          setBalance(data.user.walletBalance || 0);
        } else { router.push('/login'); }
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, [router]);

  const handleAddFunds = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || amount <= 0) return;
    setAddingFunds(true);
    try {
      const res = await fetch('/api/auth/wallet/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBalance(data.newBalance);
        setAmount('');
        toast.success(`₹${parseFloat(amount).toFixed(2)} added to wallet!`);
      } else {
        toast.error(data.error || 'Failed to add funds');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    }
    setAddingFunds(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fff8f5] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Rewards & Wallet</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Wallet Card */}
          <AnimatedSection variant="slideLeft">
            <div className="bg-gradient-to-br from-[#a13916] via-[#c2512c] to-[#a13916] animate-gradient p-8 rounded-[1.5rem] shadow-elevated text-white relative overflow-hidden flex flex-col justify-between h-full">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
              <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>

              <div className="relative z-10">
                <h3 className="text-xl font-montserrat tracking-wider mb-2">Wallet Balance</h3>
                <h2 className="text-5xl font-playfair font-bold mb-8">
                  ₹<AnimatedCounter target={balance} decimals={2} duration={1500} />
                </h2>
              </div>

              <form onSubmit={handleAddFunds} className="bg-white/10 p-4 rounded-xl border border-white/20 relative z-10">
                <label className="block text-sm font-semibold mb-2">Quick Top-Up</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70">₹</span>
                    <input
                      type="number" value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min="1" max="10000" step="0.01" placeholder="50.00"
                      className="w-full pl-8 pr-4 py-2 bg-white/10 border border-white/30 rounded-lg focus:outline-none focus:border-white text-white placeholder-white/50"
                    />
                  </div>
                  <motion.button
                    type="submit" disabled={addingFunds || !amount}
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="bg-white text-[#a13916] px-6 py-2 rounded-lg font-bold text-sm shadow-md hover:bg-[#fff8f5] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {addingFunds ? '...' : 'Add'}
                  </motion.button>
                </div>
              </form>
            </div>
          </AnimatedSection>

          {/* Points Card */}
          <AnimatedSection variant="slideRight">
            <div className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 flex flex-col justify-center items-center text-center h-full relative overflow-hidden">
              <div className="absolute inset-0 animate-shimmer pointer-events-none"></div>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-20 h-20 bg-gradient-to-br from-[#d4af37]/20 to-[#d4af37]/5 rounded-2xl flex items-center justify-center mb-4 border border-[#d4af37]/30 relative z-10"
              >
                <svg className="w-10 h-10 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </motion.div>
              <h3 className="text-2xl font-playfair font-bold text-[#221a14] mb-2 relative z-10">Veda Points</h3>
              <p className="text-4xl font-bold text-[#d4af37] mb-2 relative z-10">0</p>
              <p className="text-[#57423b] text-sm relative z-10">Earn points on every order to redeem for exclusive dishes!</p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
