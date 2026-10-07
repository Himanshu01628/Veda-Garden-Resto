"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [shaking, setShaking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to send reset code');

      if (data.simulated) {
        toast.success("Development Mode: Please check your terminal for the 6-digit OTP code!", { duration: 5000 });
      } else {
        toast.success("Reset code sent to your email!");
      }
      
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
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

          <div className="relative z-10 text-center mb-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 10, delay: 0.2 }}
              className="w-16 h-16 bg-gradient-to-br from-[#a13916] to-[#c2512c] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </motion.div>
            <h1 className="text-3xl font-playfair font-bold text-[#a13916] mb-3">Forgot Password</h1>
            <p className="text-[#8b716a] text-sm">Enter your email to receive a reset code.</p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Email</label>
              <input
                type="email" required
                className="w-full px-5 py-3 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <motion.button
              type="submit" disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#a13916] text-white py-4 rounded-xl font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Sending...</>
              ) : 'Send Reset Code'}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-sm text-[#8b716a] relative z-10">
            <Link href="/login" className="text-[#a13916] font-bold hover:underline">← Back to Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
