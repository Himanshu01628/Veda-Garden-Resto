"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import toast from 'react-hot-toast';

export default function Settings() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: '', phone: '', address: '', city: '', state: '', zipCode: ''
  });

  useEffect(() => {
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated && data.user) {
          setUser(data.user);
          setFormData({
            name: data.user.name || '', phone: data.user.phone || '',
            address: data.user.address || '', city: data.user.city || '',
            state: data.user.state || '', zipCode: data.user.zipCode || ''
          });
        } else { router.push('/login'); }
        setLoading(false);
      })
      .catch(err => { console.error(err); setLoading(false); });
  }, [router]);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        toast.success('Profile updated successfully!');
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else {
        toast.error(data.error || 'Failed to update profile');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    }
    setSaving(false);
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
      <div className="container mx-auto px-6 max-w-3xl">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-4">Profile Settings</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 md:p-10 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 space-y-8"
        >
          <AnimatedSection delay={0.1}>
            <h3 className="text-xl font-playfair font-bold text-[#221a14] mb-4 border-b border-[#8b716a]/20 pb-2">Account Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#8b716a] mb-1">Email Address (Cannot be changed)</label>
                <input type="email" disabled className="w-full px-4 py-2 bg-gray-100 border border-[#8b716a]/30 rounded-lg text-gray-500 cursor-not-allowed" value={user?.email || ''} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-1">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-1">Phone Number</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <h3 className="text-xl font-playfair font-bold text-[#221a14] mb-4 border-b border-[#8b716a]/20 pb-2">Delivery Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-[#8b716a] mb-1">Street Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-1">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-1">State</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-1">Zip Code</label>
                  <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="w-full px-4 py-2 bg-[#fff8f5] border border-[#8b716a]/30 rounded-lg focus:outline-none focus:border-[#a13916] focus:ring-2 focus:ring-[#a13916]/20 transition-all" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div className="pt-4 border-t border-[#8b716a]/20 text-right">
            <motion.button
              onClick={handleSave}
              disabled={saving}
              whileHover={{ scale: saving ? 1 : 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#a13916] text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-[#c2512c] transition-colors disabled:opacity-70 flex items-center gap-2 ml-auto"
            >
              {saving ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Saving...</>
              ) : saved ? (
                <><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>Saved!</>
              ) : (
                'Save Profile'
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
