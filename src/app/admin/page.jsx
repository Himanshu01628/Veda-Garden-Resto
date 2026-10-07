"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      // In a real app we'd fetch all orders (which admin is allowed to do)
      // Since our GET route only allows admins to fetch all when email is not provided
      // Wait, in our GET /api/orders, if no email is provided, we fetch by session.email...
      // Let's modify the client request to pass an admin flag if needed, or update the API.
      // Actually we'll need to fetch all orders for admin. Let's make an admin API route for orders,
      // or modify GET /api/orders to return all if isAdmin. We'll do that shortly.
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.data);
      } else {
        toast.error(data.error || 'Failed to fetch orders');
      }
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        toast.success(`Order status updated to ${newStatus}`);
        setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
      } else {
        toast.error(data.error || 'Update failed');
      }
    } catch (error) {
      toast.error('Network error');
    }
  };

  if (loading) {
    return <div className="min-h-screen pt-24 text-center">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-[#fff8f5] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="text-[#d4af37] tracking-[0.2em] uppercase text-sm font-bold block mb-2">Command Center</span>
          <h1 className="text-4xl font-playfair font-bold text-[#a13916]">Admin Dashboard</h1>
          <div className="w-16 h-1 bg-[#d4af37] rounded-full mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Orders Column */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-playfair font-semibold text-[#221a14] mb-4">Recent Orders</h2>
            
            <AnimatePresence>
              {orders.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-2xl text-center text-[#57423b]">
                  No orders found.
                </motion.div>
              ) : (
                orders.map((order, i) => (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass p-6 rounded-2xl shadow-ambient hover-lift"
                  >
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-bold text-lg text-[#221a14]">#{order._id.substring(order._id.length - 6)}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Preparing' ? 'bg-yellow-100 text-yellow-700' :
                            order.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-[#57423b] mb-1"><span className="font-semibold">Customer:</span> {order.customerName} ({order.customerEmail})</p>
                        <p className="text-sm text-[#57423b] mb-3"><span className="font-semibold">Total:</span> ${order.totalAmount.toFixed(2)}</p>
                        
                        <div className="text-sm">
                          {order.items.map((item, idx) => (
                            <span key={idx} className="inline-block bg-[#fff8f5] px-2 py-1 rounded border border-[#d4af37]/20 mr-2 mb-2 text-xs">
                              {item.quantity}x {item.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 min-w-[140px]">
                        <p className="text-xs font-semibold text-[#a13916] uppercase tracking-wider mb-1">Update Status</p>
                        <select 
                          className="w-full bg-[#fff8f5] border border-[#d4af37]/30 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                          value={order.status}
                          onChange={(e) => updateStatus(order._id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Quick Stats Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-playfair font-semibold text-[#221a14] mb-4">Overview</h2>
            
            <div className="glass p-6 rounded-2xl shadow-ambient">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#f0d878] rounded-full flex items-center justify-center text-white text-xl shadow-glow-gold">
                  📦
                </div>
                <div>
                  <p className="text-xs text-[#57423b] uppercase tracking-wider font-semibold">Total Orders</p>
                  <p className="text-2xl font-bold text-[#221a14]">{orders.length}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#a13916] to-[#c2512c] rounded-full flex items-center justify-center text-white text-xl">
                  ⏱️
                </div>
                <div>
                  <p className="text-xs text-[#57423b] uppercase tracking-wider font-semibold">Pending</p>
                  <p className="text-2xl font-bold text-[#221a14]">{orders.filter(o => o.status === 'Pending').length}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-400 rounded-full flex items-center justify-center text-white text-xl">
                  ✅
                </div>
                <div>
                  <p className="text-xs text-[#57423b] uppercase tracking-wider font-semibold">Delivered</p>
                  <p className="text-2xl font-bold text-[#221a14]">{orders.filter(o => o.status === 'Delivered').length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
