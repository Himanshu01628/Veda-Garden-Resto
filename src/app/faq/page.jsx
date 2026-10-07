"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

const faqs = [
  {
    question: "Do you offer vegan and gluten-free options?",
    answer: "Absolutely! Veda Garden specializes in inclusive fine dining. The majority of our menu can be made vegan, and all gluten-free items are clearly marked on the menu."
  },
  {
    question: "Do I need to make a reservation?",
    answer: "While we do accept walk-ins based on availability, we highly recommend making a reservation, especially for dinner service on weekends."
  },
  {
    question: "Is there a dress code?",
    answer: "We recommend smart casual attire to match our elegant yet relaxed dining atmosphere."
  },
  {
    question: "How does the Veda Rewards program work?",
    answer: "You earn points for every order placed online. These points can be tracked in your Account Dashboard and redeemed for complimentary dishes and exclusive tasting experiences."
  },
  {
    question: "Do you deliver to my area?",
    answer: "We currently deliver within a 10-mile radius of our location. You can enter your zip code at checkout to confirm delivery availability."
  },
];

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border-b border-[#d4af37]/20 last:border-0 overflow-hidden">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <h3 className="text-lg font-playfair font-bold text-[#221a14] group-hover:text-[#a13916] transition-colors pr-8">
          {faq.question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-8 h-8 rounded-full bg-[#fff8f5] border border-[#d4af37]/30 flex items-center justify-center shrink-0 text-[#a13916]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="pb-6 text-[#57423b] leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Have Questions?</span>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Frequently Asked Questions</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-white p-6 md:p-10 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
          
          <div className="mt-12 text-center text-[#8b716a]">
            <p className="mb-4">Still have questions?</p>
            <a href="/contact" className="inline-block text-[#a13916] font-bold hover:underline">
              Contact our team →
            </a>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
