"use client";
import AnimatedSection from '@/components/AnimatedSection';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#fff8f5] min-h-screen py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold mb-4 block">Legal</span>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#a13916] mb-6">Privacy Policy</h1>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 text-[#57423b] space-y-8 leading-relaxed">
            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">1. Introduction</h2>
              <p>
                Welcome to Veda Garden. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">2. The Data We Collect</h2>
              <p className="mb-2">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                <li><strong>Financial Data:</strong> includes payment card details (processed securely via our payment providers).</li>
                <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products or services you have purchased from us.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">3. How We Use Your Data</h2>
              <p>
                We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., fulfilling your food order).</li>
                <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                <li>Where we need to comply with a legal obligation.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed.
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
