"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        toast.success('Welcome back!');
        router.push('/dashboard');
      } else {
        setShaking(true);
        setTimeout(() => setShaking(false), 500);
        toast.error(data.error || 'Login failed');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    }
    setLoading(false);
  };

  return (
    <div className="bg-[#fff8f5] min-h-[calc(100vh-5rem)] flex items-center py-16 relative overflow-hidden">
      {/* Floating background shapes */}
      <motion.div
        animate={{ y: [-30, 30, -30], x: [-10, 10, -10] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-[#a13916]/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 max-w-md relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`bg-white p-8 md:p-12 rounded-[2rem] shadow-elevated border border-[#d4af37]/20 relative overflow-hidden ${shaking ? 'animate-shake' : ''}`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#d4af37]/10 to-transparent rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[#a13916]/5 to-transparent rounded-tr-full"></div>

          <div className="relative z-10 text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, delay: 0.2 }}
              className="w-16 h-16 bg-gradient-to-br from-[#a13916] to-[#c2512c] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <span className="text-2xl text-white">🌿</span>
            </motion.div>
            <h1 className="text-4xl font-playfair font-bold text-[#a13916] mb-3">Welcome Back</h1>
            <p className="text-[#8b716a] text-sm">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Email</label>
              <input
                type="email"
                required
                className="w-full px-5 py-3 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a]">Password</label>
                <Link href="/forgot-password" className="text-xs text-[#a13916] hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full px-5 py-3 pr-12 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#8b716a] hover:text-[#a13916] transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  )}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#a13916] text-white py-4 rounded-xl font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Authenticating...
                </>
              ) : (
                'Sign In'
              )}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-sm text-[#8b716a] relative z-10">
            Don&apos;t have an account? <Link href="/signup" className="text-[#a13916] font-bold hover:underline">Sign Up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
