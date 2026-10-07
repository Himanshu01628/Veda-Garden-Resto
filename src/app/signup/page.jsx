"use client";
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function Signup() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [shaking, setShaking] = useState(false);

  // Password strength calculation
  const passwordStrength = useMemo(() => {
    const p = formData.password;
    if (!p) return { score: 0, label: '', color: '' };
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 10) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (score <= 2) return { score: 2, label: 'Fair', color: 'bg-orange-500' };
    if (score <= 3) return { score: 3, label: 'Good', color: 'bg-yellow-500' };
    if (score <= 4) return { score: 4, label: 'Strong', color: 'bg-green-500' };
    return { score: 5, label: 'Very Strong', color: 'bg-emerald-600' };
  }, [formData.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');

      if (data.simulated) {
        toast.success('Development Mode: Check your terminal for the OTP code!', { duration: 5000 });
      } else {
        toast.success('OTP sent to your email!');
      }

      const signupData = { name: formData.name, email: formData.email, password: formData.password };
      sessionStorage.setItem('signup_data', JSON.stringify(signupData));

      router.push(`/verify-otp?email=${encodeURIComponent(formData.email)}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#fff8f5] min-h-[calc(100vh-5rem)] flex items-center py-16 relative overflow-hidden">
      {/* Floating background shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], x: [10, -10, 10] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 right-20 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [15, -25, 15] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-10 w-64 h-64 bg-[#a13916]/5 rounded-full blur-3xl"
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
              <span className="text-2xl text-white">🌱</span>
            </motion.div>
            <h1 className="text-4xl font-playfair font-bold text-[#a13916] mb-3">Join Veda Garden</h1>
            <p className="text-[#8b716a] text-sm">Create an account to order online and book tables</p>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Full Name</label>
              <input type="text" required className="w-full px-5 py-3 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Email</label>
              <input type="email" required className="w-full px-5 py-3 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} required className="w-full px-5 py-3 pr-12 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b716a] hover:text-[#a13916] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={showPassword ? "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"} /></svg>
                </button>
              </div>
              {/* Password strength meter */}
              {formData.password && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <motion.div
                        key={level}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: passwordStrength.score >= level ? 1 : 0 }}
                        className={`h-1 flex-1 rounded-full ${passwordStrength.score >= level ? passwordStrength.color : 'bg-gray-200'}`}
                        style={{ originX: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#8b716a]">{passwordStrength.label}</span>
                </motion.div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#8b716a] mb-2 ml-1">Confirm Password</label>
              <div className="relative">
                <input type={showConfirmPassword ? "text" : "password"} required className="w-full px-5 py-3 pr-12 rounded-xl border border-[#8b716a]/30 focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 outline-none transition-all bg-[#fff8f5]/50" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b716a] hover:text-[#a13916] transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={showConfirmPassword ? "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" : "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"} /></svg>
                </button>
              </div>
            </div>

            <motion.button type="submit" disabled={loading} whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }} whileTap={{ scale: 0.98 }} className="w-full bg-[#a13916] text-white py-4 rounded-xl font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2">
              {loading ? (
                <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Sending OTP...</>
              ) : (
                'Create Account'
              )}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-sm text-[#8b716a] relative z-10">
            Already have an account? <Link href="/login" className="text-[#a13916] font-bold hover:underline">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
