"use client";
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

export default function SavedAddresses() {
  const addresses = [
    { id: 1, type: 'Home', address: '123 Palm Drive, Apt 4B, Beverly Hills, CA 90210' },
    { id: 2, type: 'Work', address: '456 Corporate Blvd, Suite 200, Los Angeles, CA 90001' }
  ];

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Saved Addresses</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.1}>
          {addresses.map(addr => (
            <StaggerItem key={addr.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 relative h-full flex flex-col justify-center hover-lift"
              >
                <span className="absolute top-6 right-6 text-sm text-[#c2512c] font-bold cursor-pointer hover:underline">Edit</span>
                <div className="w-12 h-12 bg-[#a13916]/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[#a13916]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={addr.type === 'Home' ? "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" : "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"} />
                  </svg>
                </div>
                <h3 className="text-xl font-playfair font-bold text-[#221a14] mb-2">{addr.type}</h3>
                <p className="text-[#57423b] text-sm leading-relaxed">{addr.address}</p>
              </motion.div>
            </StaggerItem>
          ))}
          
          <StaggerItem>
            <motion.div
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.8)" }}
              whileTap={{ scale: 0.98 }}
              className="bg-transparent border-2 border-dashed border-[#8b716a]/30 p-8 rounded-[1.5rem] flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#a13916] transition-all h-full min-h-[200px]"
            >
              <div className="w-12 h-12 rounded-full bg-[#a13916]/5 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-[#a13916]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-[#a13916] font-bold">Add New Address</span>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </div>
  );
}
