"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Message sent! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Get in Touch</span>
          <h1 className="text-5xl font-playfair font-bold text-[#a13916] mb-6">Contact Us</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <AnimatedSection variant="slideLeft" className="space-y-8">
            <div className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10">
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-6">Visit Us</h2>
              <div className="space-y-6">
                {[
                  { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', label: 'Address', value: '123 Culinary Avenue, Food City, FC 45678' },
                  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Email', value: 'hello@vedagarden.com' },
                  { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', label: 'Phone', value: '+1 (555) 123-4567' },
                ].map((item, i) => (
                  <motion.div key={i} whileHover={{ x: 5 }} className="flex items-start gap-4 p-4 rounded-xl hover:bg-[#fff8f5] transition-colors">
                    <div className="w-12 h-12 bg-[#a13916]/10 rounded-xl flex items-center justify-center shrink-0">
                      <svg className="w-6 h-6 text-[#a13916]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#8b716a] uppercase tracking-wider block mb-1">{item.label}</span>
                      <span className="text-[#221a14] font-semibold">{item.value}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-48 rounded-[1.5rem] flex items-center justify-center border border-[#d4af37]/10 overflow-hidden">
              <div className="text-center text-[#8b716a]">
                <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <p className="text-sm font-semibold">Google Maps Integration</p>
                <p className="text-xs">Coming Soon</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection variant="slideRight">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 space-y-6">
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-2">Send a Message</h2>
              <p className="text-[#8b716a] text-sm mb-6">We&apos;d love to hear from you.</p>

              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Full Name</label>
                <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Message</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows="5" className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] resize-none"></textarea>
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="w-full bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-lg border-b-2 border-[#d4af37] flex items-center justify-center gap-2">
                {submitted ? (
                  <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>Message Sent!</>
                ) : 'Send Message'}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
