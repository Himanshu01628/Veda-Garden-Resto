"use client";
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import BackButton from '@/components/BackButton';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { cartItems, totalAmount, clearCart } = useCart();
  const [status, setStatus] = useState('idle');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    name: '', email: '', address: '', city: '', zip: '',
    cardName: '', cardNumber: '', expDate: '', cvv: ''
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setFormData(prev => ({
              ...prev, name: data.user.name || '', email: data.user.email || '',
              address: data.user.address || '', city: data.user.city || '', zip: data.user.zipCode || ''
            }));
          }
        }
      } catch (err) { console.error('Failed to fetch user data', err); }
    };
    fetchUserData();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('processing');
    try {
      const finalAmount = totalAmount * 1.08 + 50;
      const orderData = {
        items: cartItems.map(item => ({ dish: item._id, name: item.name, quantity: item.quantity, price: item.price })),
        totalAmount: finalAmount, deliveryAddress: `${formData.address}, ${formData.city} ${formData.zip}`,
        customerName: formData.name, customerEmail: formData.email, paymentMethod
      };
      const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData) });
      if (!res.ok) throw new Error('Order failed');
      setStatus('success');
      clearCart();
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error(error);
      setStatus('error');
      toast.error('There was an error placing your order.');
    }
  };

  const finalAmount = totalAmount * 1.08 + 50;
  const upiUrl = `upi://pay?pa=vedagarden@upi&pn=Veda%20Garden&am=${finalAmount.toFixed(2)}&cu=INR`;
  const steps = ['Details', 'Payment', 'Confirm'];
  const currentStep = status === 'success' ? 3 : paymentMethod ? 2 : 1;

  if (cartItems.length === 0 && status !== 'success') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#fff8f5]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4">
          <h2 className="text-3xl font-playfair font-bold text-[#a13916]">Checkout Unavailable</h2>
          <p className="text-[#57423b]">Your cart is empty.</p>
          <a href="/menu" className="inline-block bg-[#a13916] text-white px-6 py-2 rounded-full mt-4">Return to Menu</a>
        </motion.div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#fff8f5]">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', damping: 20 }} className="bg-white p-12 rounded-[2rem] shadow-elevated text-center max-w-lg w-full border border-[#d4af37]/10">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 10, delay: 0.2 }} className="relative w-24 h-24 mx-auto mb-6">
            <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 2, 0] }} transition={{ duration: 1, delay: 0.3 }} className="absolute inset-0 bg-[#5d7f13]/20 rounded-full" />
            <div className="w-24 h-24 bg-[#5d7f13]/10 rounded-full flex items-center justify-center relative z-10">
              <motion.svg initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }} className="w-12 h-12 text-[#5d7f13]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <motion.path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }} />
              </motion.svg>
            </div>
          </motion.div>
          <h2 className="text-3xl font-playfair font-bold text-[#a13916] mb-4">Order Confirmed!</h2>
          <p className="text-[#57423b] mb-8">Thank you, {formData.name}. Your order has been placed successfully.</p>
          <a href="/dashboard" className="inline-block bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-all">Track Order</a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#fff8f5] min-h-screen py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-6"><BackButton /></div>

        {/* Progress Bar */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <motion.div animate={{ backgroundColor: currentStep >= i + 1 ? '#a13916' : '#e8d9d2' }} className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold">
                <span className={currentStep >= i + 1 ? 'text-white' : 'text-[#8b716a]'}>{i + 1}</span>
              </motion.div>
              <span className={`text-sm font-semibold hidden sm:block ${currentStep >= i + 1 ? 'text-[#a13916]' : 'text-[#8b716a]'}`}>{s}</span>
              {i < steps.length - 1 && <div className="w-8 h-0.5 bg-[#d4af37]/30 rounded-full"></div>}
            </div>
          ))}
        </div>

        <AnimatedSection>
          <h1 className="text-4xl font-playfair font-bold text-[#a13916] mb-12">Checkout</h1>
        </AnimatedSection>

        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10">
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-6">Delivery Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Street Address</label>
                  <input required name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">City</label>
                  <input required name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">ZIP Code</label>
                  <input required name="zip" value={formData.zip} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c] transition-shadow" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10">
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-6">Payment Method</h2>
              <div className="flex gap-4 mb-8">
                {['card', 'upi'].map((method) => (
                  <motion.button key={method} type="button" onClick={() => setPaymentMethod(method)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className={`flex-1 py-3 rounded-lg border-2 font-bold transition-all ${paymentMethod === method ? 'border-[#a13916] bg-[#a13916]/10 text-[#a13916]' : 'border-gray-200 text-gray-500 hover:border-[#a13916]/50'}`}>
                    {method === 'card' ? 'Credit/Debit Card' : 'UPI Scanner'}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {paymentMethod === 'card' ? (
                  <motion.div key="card" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-2">
                      <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Name on Card</label>
                      <input required name="cardName" value={formData.cardName} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Card Number</label>
                      <input required name="cardNumber" value={formData.cardNumber} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">Expiry Date</label>
                      <input required name="expDate" value={formData.expDate} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#8b716a] mb-2 uppercase tracking-wider">CVV</label>
                      <input required name="cvv" value={formData.cvv} onChange={handleChange} className="w-full px-4 py-3 bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2512c]" placeholder="123" />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="upi" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#d4af37]/50 rounded-xl bg-[#fff8f5] text-center">
                    <p className="text-[#8b716a] font-semibold mb-4">Scan the QR Code using any UPI App</p>
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`} alt="UPI QR Code" className="w-48 h-48 border-4 border-white shadow-md rounded-lg mb-4" />
                    <p className="text-[#a13916] font-bold text-xl mb-1">₹{finalAmount.toFixed(2)}</p>
                    <p className="text-xs text-gray-400">Merchant: Veda Garden</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-[400px]">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-8 rounded-[1.5rem] shadow-ambient border border-[#d4af37]/10 sticky top-28">
              <h2 className="text-2xl font-playfair font-bold text-[#221a14] mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm text-[#57423b]">
                    <span>{item.quantity}x {item.name}</span>
                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#8b716a]/20 pt-4 space-y-2 mb-6 text-[#57423b] text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{totalAmount.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>₹{(totalAmount * 0.08).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>₹50.00</span></div>
              </div>
              <div className="border-t border-[#8b716a]/20 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-[#221a14]">Total</span>
                  <span className="text-2xl font-bold text-[#c2512c]">₹{finalAmount.toFixed(2)}</span>
                </div>
              </div>
              <motion.button type="submit" disabled={status === 'processing'} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                className="w-full bg-[#a13916] text-[#fff8f5] px-8 py-4 rounded-full font-montserrat text-sm font-bold tracking-wider hover:bg-[#c2512c] transition-all shadow-lg border-b-2 border-[#d4af37] disabled:opacity-70 flex items-center justify-center gap-2">
                {status === 'processing' ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>Processing...</>) : 'Place Order'}
              </motion.button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
