"use client";
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ otp: '', newPassword: '' });
  const [shaking, setShaking] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!email) router.push('/forgot-password');
  }, [email, router]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...formData }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Failed to reset password');
      
      toast.success("Password reset successfully! Please log in.");
      router.push('/login?reset=success');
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
        className="absolute top-20 right-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-[#a13916]/5 rounded-full blur-3xl"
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </motion.div>
            <h1 className="text-3xl font-playfair font-bold text-[#a13916] mb-3">Reset Password</h1>
            <p className="text-[#8b716a] text-sm">Enter the 6-digit code sent to <span className="font-semibold">{email}</span></p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">6-Digit Code</label>
              <input
                type="text" maxLength="6" required name="otp"
                className="w-full px-5 py-4 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50 text-center tracking-[0.5em] text-2xl font-bold"
                value={formData.otp} onChange={handleChange} placeholder="000000"
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">New Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"} required name="newPassword"
                  className="w-full px-5 py-3 pr-12 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50"
                  value={formData.newPassword} onChange={handleChange}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b716a] hover:text-[#a13916] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={showPassword ? "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"} />
                  </svg>
                </button>
              </div>
            </div>

            <motion.button
              type="submit" disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#a13916] text-white py-4 rounded-xl font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Resetting...</>
              ) : 'Set New Password'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default function ResetPassword() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#fff8f5] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <ResetPasswordContent />
    </Suspense>
  );
}
