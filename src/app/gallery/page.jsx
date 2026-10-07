"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import ImageLightbox from '@/components/ImageLightbox';

const images = [
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&w=800&q=80', alt: 'Elegant Interior', height: 'h-80' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&w=800&q=80', alt: 'Fine Dining Setup', height: 'h-64' },
  { src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&w=800&q=80', alt: 'Chef Plating Art', height: 'h-96' },
  { src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&w=800&q=80', alt: 'Signature Cuisine', height: 'h-72' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&w=800&q=80', alt: 'Culinary Feast', height: 'h-80' },
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&w=800&q=80', alt: 'Decadent Dessert', height: 'h-64' },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&w=800&q=80', alt: 'Atmospheric Dining', height: 'h-96' },
  { src: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&w=800&q=80', alt: 'Indian Spices', height: 'h-72' },
  { src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&w=800&q=80', alt: 'Vibrant Thali', height: 'h-80' },
];

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Visual Journey</span>
          <h1 className="text-5xl font-playfair font-bold text-[#a13916] mb-6">Gallery</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full mb-4"></div>
          <p className="text-[#57423b] max-w-lg mx-auto">A visual tour through our culinary artistry, ambiance, and the moments that define Veda Garden.</p>
        </AnimatedSection>

        {/* Masonry Grid */}
        <StaggerContainer className="masonry-grid" staggerDelay={0.08}>
          {images.map((img, i) => (
            <StaggerItem key={i}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`relative group overflow-hidden rounded-[1.5rem] shadow-ambient bg-gray-200 cursor-pointer ${img.height}`}
                onClick={() => setLightboxImage(img)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Hover overlay with caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <motion.p
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="text-white font-montserrat text-sm font-semibold tracking-wider"
                  >
                    {img.alt}
                  </motion.p>
                </div>

                {/* Expand icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-[#221a14]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ImageLightbox
        image={lightboxImage}
        isOpen={!!lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
