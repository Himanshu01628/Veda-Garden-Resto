"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import AnimatedSection from '@/components/AnimatedSection';

// -------------------------------------------------------------
// Animated Scenes
// -------------------------------------------------------------

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get('id');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const steps = [
    { 
      id: 'Pending', 
      label: 'Order Received', 
      desc: 'We are confirming your details.', 
      image: '/images/order_pending_luxury_1786977241090.jpg' 
    },
    { 
      id: 'Preparing', 
      label: 'Preparing', 
      desc: 'Our chefs are working their magic.', 
      image: '/images/order_preparing_luxury_1786977258745.jpg' 
    },
    { 
      id: 'Out for Delivery', 
      label: 'Out for Delivery', 
      desc: 'Your order is on the way.', 
      image: '/images/order_delivery_luxury_1786977281061.jpg' 
    },
    { 
      id: 'Delivered', 
      label: 'Delivered', 
      desc: 'Enjoy your organic luxury experience.', 
      image: '/images/order_delivered_luxury_1786977299238.jpg' 
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`);
        if (res.ok) {
          const resData = await res.json();
          if (resData.success) {
            setOrder(resData.data);
            
            const initialIndex = steps.findIndex(s => s.id === (resData.data.status || 'Pending'));
            const safeIndex = Math.max(0, initialIndex);
            
            setStartIndex(safeIndex);
            setActiveIndex(safeIndex);
            
            // Set initial width
            const startPercent = (safeIndex / (steps.length - 1)) * 100;
            setBarWidth(startPercent);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  // Discrete state updates (every 5 seconds) to trigger image/text crossfades.
  useEffect(() => {
    if (loading || !order || activeIndex >= steps.length - 1) return;

    const timer = setTimeout(() => {
      setActiveIndex(prev => Math.min(steps.length - 1, prev + 1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [loading, order, activeIndex, steps.length]);

  // CSS Progress Animation Trigger
  useEffect(() => {
    if (loading || !order) return;
    
    // Slight delay to ensure the DOM is mounted with the initial width before triggering the CSS transition to 100%
    const t = setTimeout(() => {
      setBarWidth(100);
    }, 100);
    
    return () => clearTimeout(t);
  }, [loading, order]);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[40vh] flex flex-col items-center justify-center text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-5xl mb-6 text-[#d4af37]">🔍</div>
          <h2 className="text-3xl font-playfair font-bold text-[#221a14] mb-3">Order Not Found</h2>
          <p className="text-[#8b716a] mb-8 max-w-md mx-auto">We couldn't find an order with this tracking ID. Please check the ID or return to your dashboard.</p>
          <button 
            onClick={() => router.push('/dashboard')} 
            className="bg-[#a13916] text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-[#8b3113] transition-colors"
          >
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  const currentStep = steps[activeIndex];
  const progressStart = startIndex / (steps.length - 1);
  const remainingTime = 15 * (1 - progressStart); // Total 15 seconds remaining from 0

  return (
    <AnimatedSection className="max-w-4xl mx-auto">
      {/* Demo Notice */}
      {activeIndex < steps.length - 1 && (
        <div className="bg-[#fff8f5] border border-[#d4af37]/30 text-[#8b716a] text-xs px-4 py-2 rounded-lg mb-6 text-center font-semibold">
          LIVE PITCH MODE: Tracking progress simulates automatically.
        </div>
      )}

      <div className="bg-white rounded-[2rem] shadow-2xl border border-[#d4af37]/20 overflow-hidden">
        
        {/* Header Area */}
        <div className="bg-gradient-to-r from-[#fff8f5] to-[#fcebe1] p-8 md:p-10 border-b border-[#d4af37]/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-[#a13916] font-bold tracking-widest text-xs uppercase block mb-2">Order Tracking</span>
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-[#221a14]">
              #{order._id.slice(-8).toUpperCase()}
            </h2>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-[#d4af37]/10 text-center min-w-[140px]">
            <span className="text-xs text-[#8b716a] font-semibold uppercase block mb-1">Estimated Arrival</span>
            <span className="text-xl font-bold text-[#a13916]">
              {activeIndex === 3 ? 'Arrived' : `${35 - activeIndex * 10} Mins`}
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-0 relative flex flex-col items-center">
          
          {/* Crossfading Hero Images */}
          <div className="relative w-full h-64 md:h-80 shadow-inner bg-[#221a14] overflow-hidden">
            {steps.map((step, idx) => (
              <Image 
                key={step.id}
                src={step.image} 
                alt={step.label}
                fill
                className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${idx === activeIndex ? 'opacity-90 z-10' : 'opacity-0 z-0'}`}
                priority={true} 
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80 z-20"></div>
          </div>

          {/* Clean Stepper Progress */}
          <div className="relative w-full max-w-4xl mx-auto px-6 md:px-12 pt-12 pb-16 -mt-10 bg-white rounded-t-3xl z-30 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            
            {/* Fixed height container to completely eliminate layout shift "chunkiness" during text transitions */}
            <div className="h-28 flex flex-col items-center justify-center mb-4">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="w-full text-center"
                >
                  <h3 className="text-3xl font-playfair font-bold text-[#221a14] mb-2">
                    {currentStep.label}
                  </h3>
                  <p className="text-base text-[#8b716a]">
                    {currentStep.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative">
              {/* Background Line */}
              <div className="absolute top-5 left-[12.5%] right-[12.5%] h-1.5 bg-[#fcebe1] rounded-full overflow-hidden">
                  {/* Active Progress Line (Rock-solid CSS Transition that CANNOT restart on React re-render) */}
                  <div 
                    className="absolute top-0 left-0 bottom-0 bg-[#a13916]"
                    style={{ 
                      width: `${barWidth}%`, 
                      transition: barWidth === 100 ? `width ${remainingTime}s linear` : 'none' 
                    }}
                  ></div>
              </div>

              {/* Steps */}
              <div className="relative flex justify-between z-10 px-0">
                {steps.map((step, idx) => {
                  const isCompleted = idx < activeIndex;
                  const isCurrent = idx === activeIndex;
                  
                  return (
                    <div key={step.id} className="flex flex-col items-center w-1/4">
                      <motion.div 
                        initial={false}
                        animate={{
                          backgroundColor: isCompleted || isCurrent ? '#a13916' : '#ffffff',
                          borderColor: isCompleted || isCurrent ? '#a13916' : '#e8dbd5',
                          scale: isCurrent ? 1.2 : 1
                        }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center mb-4 bg-white shadow-sm font-bold relative overflow-hidden"
                      >
                        {isCompleted ? (
                          <motion.svg 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="w-5 h-5 text-white relative z-10" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </motion.svg>
                        ) : (
                          <span className={`relative z-10 ${isCurrent ? 'text-white' : 'text-gray-400 opacity-50'}`}>{idx + 1}</span>
                        )}
                      </motion.div>
                      
                      <span className={`text-[11px] md:text-sm font-bold uppercase tracking-wider text-center transition-colors duration-500 ${isCurrent ? 'text-[#a13916]' : isCompleted ? 'text-[#221a14]' : 'text-[#a89690]'}`}>
                        <span className="hidden md:inline">{step.label}</span>
                        <span className="md:hidden">{step.label.split(' ')[0]}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="bg-[#fff8f5] min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-4">Live Tracking</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <Suspense fallback={
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <TrackOrderContent />
        </Suspense>
      </div>
    </div>
  );
}
