"use client";
import AnimatedSection from '@/components/AnimatedSection';

export default function TermsOfService() {
  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Legal</span>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Terms of Service</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 text-[#57423b] space-y-8 leading-relaxed">
            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">1. Agreement to Terms</h2>
              <p>
                By accessing our website and placing orders, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">2. Online Ordering & Payments</h2>
              <p className="mb-2">When placing an order through Veda Garden:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>You warrant that all details you provide to us are true, accurate, current and complete.</li>
                <li>You confirm that the credit or debit card you are using is your own.</li>
                <li>All orders are subject to acceptance and availability.</li>
                <li>Prices and availability of items are subject to change without notice.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">3. Veda Rewards Program</h2>
              <p>
                The Veda Rewards program is offered at the sole discretion of Veda Garden. Points have no cash value and cannot be exchanged for cash. We reserve the right to alter, modify, or terminate the rewards program at any time without prior notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">4. Allergies & Dietary Restrictions</h2>
              <p>
                While we take extreme care to prevent cross-contamination, our kitchen handles nuts, dairy, soy, and gluten. Please inform us of any severe allergies before placing your order. We cannot guarantee that any dish is 100% free of allergens.
              </p>
            </section>
            
            <div className="pt-8 border-t border-[#d4af37]/20 text-sm text-[#8b716a]">
              Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
