"use client";
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

function VerifyOTPContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (!email) router.push('/signup');
  }, [email, router]);

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to resend OTP');
      
      if (data.simulated) {
        toast.success("Development Mode: Check terminal for new OTP!", { duration: 5000 });
      } else {
        toast.success("A new OTP has been sent to your email.");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Invalid OTP');
      
      const signupDataStr = sessionStorage.getItem('signup_data');
      if (!signupDataStr) throw new Error('Session expired. Please try signing up again.');
      
      const signupData = JSON.parse(signupDataStr);
      
      const signupRes = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...signupData, isVerified: true }),
      });
      
      const signupResult = await signupRes.json();
      if (!signupRes.ok) throw new Error(signupResult.error || 'Failed to complete registration');
      
      sessionStorage.removeItem('signup_data');
      toast.success("Welcome to Veda Garden!");
      router.push('/dashboard');
      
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.div>
            <h1 className="text-3xl font-playfair font-bold text-[#a13916] mb-3">Verify Email</h1>
            <p className="text-[#8b716a] text-sm">We've sent a 6-digit code to <span className="font-semibold">{email}</span></p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">6-Digit Code</label>
              <input
                type="text" maxLength="6" required
                className="w-full px-5 py-4 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50 text-center tracking-[0.5em] text-2xl font-bold"
                value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="000000"
              />
            </div>

            <motion.button
              type="submit" disabled={loading || resending}
              whileHover={{ scale: (loading || resending) ? 1 : 1.02, y: (loading || resending) ? 0 : -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#a13916] text-white py-4 rounded-xl font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2 mb-4"
            >
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Verifying...</>
              ) : 'Verify & Complete'}
            </motion.button>
            
            <button
              type="button" onClick={handleResend} disabled={loading || resending}
              className="w-full py-3 rounded-xl text-sm font-bold text-[#a13916] bg-transparent hover:bg-[#a13916]/5 border border-[#a13916]/30 transition-colors disabled:opacity-50"
            >
              {resending ? 'Sending...' : 'Resend OTP'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default function VerifyOTP() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#fff8f5] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <VerifyOTPContent />
    </Suspense>
  );
}
