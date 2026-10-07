"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import toast from 'react-hot-toast';

const seatingOptions = [
  { value: 'indoor', label: 'Indoor', icon: '🏛️', desc: 'Elegant dining room' },
  { value: 'patio', label: 'Outdoor Patio', icon: '🌿', desc: 'Garden-view seating' },
  { value: 'bar', label: 'Bar Seating', icon: '🍸', desc: 'Casual counter vibe' },
];

export default function ReservationsPage() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('idle');
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    date: '',
    time: '',
    guests: '2',
    occasion: '',
    seatingPreference: 'indoor',
  });

  // Autofill user data
  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated && data.user) {
          setFormData(prev => ({
            ...prev,
            customerName: data.user.name || '',
            customerEmail: data.user.email || '',
          }));
        }
      })
      .catch(() => {});
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('processing');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed to book table');
      setStatus('success');
      toast.success('Table reserved successfully!');
    } catch (error) {
      console.error(error);
      setStatus('error');
      toast.error('Failed to book table. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#fff8f5]">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="bg-white p-12 rounded-[2rem] shadow-elevated text-center max-w-lg w-full border border-[#d4af37]/10"
        >
          {/* Animated checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-[#5d7f13]/10 rounded-full flex items-center justify-center mx-auto mb-6 relative"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 0] }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute inset-0 bg-[#5d7f13]/10 rounded-full"
            />
            <span className="text-5xl relative z-10">🍽️</span>
          </motion.div>
          <h2 className="text-3xl font-playfair font-bold text-[#a13916] mb-4">Table Reserved!</h2>
          <p className="text-[#57423b] mb-8">
            Thank you, {formData.customerName}. We look forward to hosting you on {formData.date} at {formData.time}.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => { setStatus('idle'); setStep(1); }}
            className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors"
          >
            Book Another Table
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatedSection className="text-center mb-12">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Secure Your Spot</span>
          <h1 className="text-5xl font-playfair font-bold text-[#a13916] mb-6">Reservations</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <motion.div
                animate={{
                  backgroundColor: step >= s ? '#a13916' : '#e8d9d2',
                  scale: step === s ? 1.1 : 1,
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
              >
                <span className={step >= s ? 'text-white' : 'text-[#8b716a]'}>{s}</span>
              </motion.div>
              <span className={`text-sm font-semibold ${step >= s ? 'text-[#a13916]' : 'text-[#8b716a]'}`}>
                {s === 1 ? 'Personal Info' : 'Booking Details'}
              </span>
              {s < 2 && <div className="w-12 h-0.5 bg-[#d4af37]/30 rounded-full"></div>}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Full Name</label>
                  <input required name="customerName" value={formData.customerName} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Email Address</label>
                  <input required type="email" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" placeholder="jane@example.com" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Special Occasion (Optional)</label>
                  <input name="occasion" value={formData.occasion} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" placeholder="Birthday, Anniversary, etc." />
                </div>
                <div className="md:col-span-2 text-right">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      if (!formData.customerName || !formData.customerEmail) {
                        toast.error('Please fill in your name and email');
                        return;
                      }
                      setStep(2);
                    }}
                    className="bg-[#a13916] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-[#c2512c] transition-colors border-b-2 border-[#d4af37]"
                  >
                    Next: Booking Details →
                  </motion.button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Date</label>
                    <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Time</label>
                    <input required type="time" name="time" value={formData.time} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Number of Guests</label>
                    <select name="guests" value={formData.guests} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow">
                      {[...Array(10)].map((_, i) => (
                        <option key={i+1} value={i+1}>{i+1} {i === 0 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Seating Preference Cards */}
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-4 uppercase tracking-wider">Seating Preference</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {seatingOptions.map((opt) => (
                      <motion.button
                        key={opt.value}
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setFormData({ ...formData, seatingPreference: opt.value })}
                        className={`p-5 rounded-xl border-2 text-center transition-all ${
                          formData.seatingPreference === opt.value
                            ? 'border-[#a13916] bg-[#a13916]/5 shadow-md'
                            : 'border-[#d4af37]/20 hover:border-[#a13916]/50'
                        }`}
                      >
                        <span className="text-3xl block mb-2">{opt.icon}</span>
                        <span className="font-bold text-[#221a14] block">{opt.label}</span>
                        <span className="text-xs text-[#8b716a]">{opt.desc}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[#a13916] font-semibold hover:underline"
                  >
                    ← Back
                  </button>
                  <motion.button
                    type="submit"
                    disabled={status === 'processing'}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-[#a13916] text-[#fff8f5] px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37] disabled:opacity-70"
                  >
                    {status === 'processing' ? 'Confirming...' : 'Confirm Reservation'}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
