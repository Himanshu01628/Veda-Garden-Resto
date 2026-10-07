"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import AnimatedCounter from '@/components/AnimatedCounter';

const categoryCards = [
  {
    title: 'Exquisite Starters',
    desc: 'Awaken your palate with our signature appetizers.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    alt: 'Starters',
  },
  {
    title: 'Signature Mains',
    desc: 'Hearty, wholesome, and unforgettably flavorful.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    alt: 'Mains',
  },
  {
    title: 'Decadent Desserts',
    desc: 'The perfect sweet ending to your culinary voyage.',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    alt: 'Desserts',
  },
];

const features = [
  { icon: '🌱', title: '100% Organic', desc: 'Locally sourced from certified organic farms for peak freshness.' },
  { icon: '👨‍🍳', title: 'Master Chefs', desc: 'Internationally acclaimed culinary artisans crafting every dish.' },
  { icon: '⭐', title: '5-Star Experience', desc: 'An ambiance designed for pure relaxation and indulgent luxury.' },
];

const testimonials = [
  { name: 'Priya S.', rating: 5, text: 'The most exquisite vegetarian dining I have ever experienced. The Truffle Risotto was absolutely divine!', avatar: 'P' },
  { name: 'Rahul M.', rating: 5, text: 'Veda Garden redefines what vegetarian cuisine can be. Every dish is a work of art. Absolutely stunning.', avatar: 'R' },
  { name: 'Ananya K.', rating: 5, text: 'The ambiance, the service, the food — everything is perfect. This is our go-to for every special occasion.', avatar: 'A' },
  { name: 'Vikram T.', rating: 5, text: 'I brought international guests here and they were blown away. Best restaurant in the city, hands down.', avatar: 'V' },
];

const stats = [
  { value: 500, suffix: '+', label: 'Dishes Served Daily' },
  { value: 4.9, suffix: '', label: 'Customer Rating', decimals: 1 },
  { value: 50, suffix: '+', label: 'Events Hosted' },
  { value: 12, suffix: '', label: 'Years of Excellence' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* ========================
          HERO SECTION
          ======================== */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Restaurant Interior"
            className="w-full h-full object-cover brightness-[0.35]"
          />
        </motion.div>

        {/* Floating decorative elements */}
        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [-20, 20, -20] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-[10%] w-3 h-3 bg-[#d4af37]/30 rounded-full blur-[1px]"
          />
          <motion.div
            animate={{ y: [15, -15, 15] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-1/3 right-[15%] w-2 h-2 bg-[#d4af37]/40 rounded-full"
          />
          <motion.div
            animate={{ y: [-10, 25, -10] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute bottom-1/3 left-[20%] w-4 h-4 bg-[#d4af37]/20 rounded-full blur-[2px]"
          />
          <motion.div
            animate={{ y: [20, -20, 20], x: [-5, 5, -5] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-[60%] right-[25%] w-2 h-2 bg-[#ffdbd0]/30 rounded-full"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#d4af37] tracking-[0.3em] uppercase text-sm font-bold mb-6 block"
          >
            Experience the Extraordinary
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-playfair text-white mb-6 leading-tight"
          >
            A Symphony of <br />
            <span className="text-[#ffdbd0] italic">Vegetarian</span> Flavors
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Discover a world of organic luxury where every dish is a masterpiece crafted with culinary mindfulness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-[#a13916] text-[#fff8f5] px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-colors shadow-xl border-b-2 border-[#d4af37]"
              >
                Explore Menu
              </motion.span>
            </Link>
            <Link href="/reservations">
              <motion.span
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-transparent text-white border border-[#d4af37] px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-white/10 transition-colors shadow-xl"
              >
                Book a Table
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-[#d4af37] rounded-full"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* ========================
          FEATURES SECTION
          ======================== */}
      <section className="py-20 bg-[#fff8f5] relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8" staggerDelay={0.15}>
            {features.map((feature, i) => (
              <StaggerItem key={i}>
                <div className="text-center p-8 rounded-2xl hover-lift cursor-default">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 bg-gradient-to-br from-[#fcebe1] to-[#fff8f5] rounded-2xl flex items-center justify-center mx-auto mb-5 border border-[#d4af37]/20 shadow-ambient text-3xl"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-playfair font-bold text-[#a13916] mb-2">{feature.title}</h3>
                  <p className="text-[#57423b] text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================
          CULINARY JOURNEY (CATEGORIES)
          ======================== */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Curated For You</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916]">Our Culinary Journey</h2>
            <div className="w-24 h-1 bg-[#d4af37] mx-auto mt-6 rounded-full"></div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-10" staggerDelay={0.2}>
            {categoryCards.map((card, i) => (
              <StaggerItem key={i}>
                <Link href="/menu">
                  <div className="group rounded-[1.5rem] overflow-hidden shadow-ambient bg-white cursor-pointer card-hover border border-[#d4af37]/5">
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                    <div className="p-8 text-center">
                      <h3 className="text-2xl font-playfair font-bold text-[#221a14] mb-2">{card.title}</h3>
                      <p className="text-[#57423b] mb-4">{card.desc}</p>
                      <span className="text-[#c2512c] font-semibold text-sm uppercase tracking-wider group-hover:text-[#a13916] transition-colors inline-flex items-center gap-2">
                        View Collection
                        <motion.span
                          className="inline-block"
                          initial={{ x: 0 }}
                          whileHover={{ x: 4 }}
                        >
                          →
                        </motion.span>
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================
          STATS / COUNTERS
          ======================== */}
      <section className="py-20 bg-[#221a14] relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37] rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#a13916] rounded-full blur-[80px]"></div>
        </div>

        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" staggerDelay={0.1}>
            {stats.map((stat, i) => (
              <StaggerItem key={i}>
                <div className="p-6">
                  <div className="text-4xl md:text-5xl font-playfair font-bold text-[#d4af37] mb-2">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals || 0}
                    />
                  </div>
                  <p className="text-[#dec0b7] text-sm font-montserrat tracking-wider uppercase">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================
          TESTIMONIALS
          ======================== */}
      <section className="py-24 bg-[#fff8f5] overflow-hidden">
        <div className="container mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">What Our Guests Say</span>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916]">Voices of Delight</h2>
            <div className="w-24 h-1 bg-[#d4af37] mx-auto mt-6 rounded-full"></div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.12}>
            {testimonials.map((t, i) => (
              <StaggerItem key={i}>
                <div className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 hover-lift h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <span key={j} className="text-[#d4af37] text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-[#57423b] text-sm leading-relaxed flex-1 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-6 pt-6 border-t border-[#8b716a]/10">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#a13916] to-[#c2512c] rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {t.avatar}
                    </div>
                    <span className="font-semibold text-[#221a14] text-sm">{t.name}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ========================
          CTA BANNER
          ======================== */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#a13916] via-[#c2512c] to-[#a13916] animate-gradient"></div>
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <AnimatedSection className="container mx-auto px-6 text-center relative z-10" variant="scale">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-6">
            Ready for an Unforgettable Evening?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10 font-light">
            Join us for an extraordinary dining experience that celebrates the art of vegetarian cuisine.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/reservations">
              <motion.span
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-[#a13916] px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider shadow-xl hover:shadow-2xl transition-shadow"
              >
                Reserve Your Table
              </motion.span>
            </Link>
            <Link href="/menu">
              <motion.span
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-transparent text-white border-2 border-white/50 px-10 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-white/10 transition-colors"
              >
                View Full Menu
              </motion.span>
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
