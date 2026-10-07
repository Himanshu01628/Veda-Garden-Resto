"use client";

import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

const timeline = [
  { year: '2014', title: 'The Seed is Planted', desc: 'Chef Arjun Mehta envisions a vegetarian fine-dining concept that celebrates organic, locally sourced ingredients.' },
  { year: '2016', title: 'Doors Open', desc: 'Veda Garden opens its doors to the public, earning rave reviews within the first month.' },
  { year: '2019', title: 'Award-Winning Cuisine', desc: 'Awarded "Best Vegetarian Restaurant" by the National Culinary Guild for three consecutive years.' },
  { year: '2024', title: 'A Growing Legacy', desc: 'Expanded to our beautiful garden patio and launched online ordering to bring Veda Garden to your doorstep.' },
];

const qualityCards = [
  { icon: '🌱', title: '100% Organic', desc: 'Sourced directly from certified organic farms.' },
  { icon: '👨‍🍳', title: 'Master Chefs', desc: 'Prepared by internationally acclaimed culinary experts.' },
  { icon: '✨', title: 'Premium Experience', desc: 'An ambiance designed for pure relaxation and luxury.' },
];

export default function About() {
  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-[#a13916] mb-6">The Soul of Veda Garden</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <AnimatedSection variant="slideLeft">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Restaurant Story"
                className="rounded-[1.5rem] shadow-elevated"
              />
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#d4af37]/30 rounded-[1rem] -z-10"></div>
            </div>
          </AnimatedSection>

          <AnimatedSection variant="slideRight" className="space-y-6 text-[#57423b] text-lg leading-relaxed font-light">
            <p>
              Veda Garden was born from a simple yet profound vision: to elevate vegetarian cuisine to a fine-dining art form. We believe that plant-based food can be luxurious, deeply satisfying, and visually stunning.
            </p>
            <p>
              Every ingredient we source is a testament to our commitment to quality. We partner with local organic farmers who share our passion for sustainability and flavor.
            </p>
            <p className="font-semibold text-[#a13916] italic font-playfair text-xl">
              &ldquo;Food is not just sustenance; it is an experience, a memory, and a celebration of life.&rdquo;
            </p>
          </AnimatedSection>
        </div>

        {/* Timeline */}
        <AnimatedSection className="mb-24">
          <h2 className="text-3xl font-playfair font-bold text-[#221a14] text-center mb-12">Our Journey</h2>
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#d4af37]/30 -translate-x-1/2 hidden md:block"></div>

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <AnimatedSection
                  key={i}
                  variant={i % 2 === 0 ? 'slideLeft' : 'slideRight'}
                  delay={i * 0.15}
                  className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="text-[#d4af37] font-bold text-lg font-montserrat">{item.year}</span>
                    <h3 className="text-xl font-playfair font-bold text-[#221a14] mt-1 mb-2">{item.title}</h3>
                    <p className="text-[#57423b] text-sm leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Center dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', damping: 10, stiffness: 200 }}
                    className="w-5 h-5 bg-[#a13916] rounded-full border-4 border-[#fff8f5] shadow-md relative z-10 shrink-0"
                  />

                  <div className="flex-1"></div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Quality Standards */}
        <AnimatedSection>
          <div className="bg-white rounded-[1.5rem] p-12 shadow-ambient text-center border border-[#d4af37]/10">
            <h2 className="text-3xl font-playfair font-bold text-[#221a14] mb-8">Our Quality Standards</h2>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
              {qualityCards.map((card, i) => (
                <StaggerItem key={i}>
                  <motion.div whileHover={{ y: -5 }} className="group">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-16 h-16 bg-[#fcebe1] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#d4af37]/30 text-2xl"
                    >
                      {card.icon}
                    </motion.div>
                    <h3 className="font-bold text-[#a13916] mb-2">{card.title}</h3>
                    <p className="text-sm text-[#57423b]">{card.desc}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
