import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle2, ShoppingBag, Truck, Calendar, CreditCard, ArrowRight } from 'lucide-react';
import API_URL from '../utils/api';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // Trigger Confetti and fetch Order Details
  useEffect(() => {
    // Run confetti if the library was loaded in index.html
    if (window.confetti) {
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        window.confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        window.confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }

    const fetchOrder = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/orders/${id}`);
        setOrder(res.data);
      } catch (err) {
        console.error('Error fetching order details', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <CheckCircle2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="font-extrabold text-slate-800 text-lg mb-2">Order Confirmed!</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Your order has been placed, but we couldn't load details. Visit your profile to view order history.
        </p>
        <Link
          to="/profile"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-all shadow block"
        >
          View Profile & History
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Success Badge Banner */}
      <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white p-8 md:p-12 rounded-[2rem] text-center mb-8 shadow-xl relative overflow-hidden">
        <div className="absolute w-60 h-60 bg-blue-500/10 rounded-full blur-3xl -top-10 -left-10"></div>
        <div className="absolute w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl -bottom-10 -right-10"></div>

        <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-6 drop-shadow-md animate-bounce" />
        <h1 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Order Placed!</h1>
        <p className="text-indigo-200 text-sm md:text-base max-w-md mx-auto mb-4">
          Thank you for shopping at ShopEZ. Your transaction has completed successfully.
        </p>
        <span className="text-xs uppercase font-semibold font-mono bg-indigo-500/30 border border-indigo-400/20 px-4 py-1.5 rounded-full text-indigo-300">
          Order ID: {order._id}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Shipping details info card */}
        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-4 border-b border-slate-50 pb-2 flex items-center gap-2">
            <Truck className="w-4 h-4 text-indigo-600" />
            Shipping Details
          </h3>
          <p className="font-bold text-slate-800 text-sm mb-1">{order.user?.name || 'Customer'}</p>
          <p className="text-slate-500 text-sm">{order.shippingDetails.address}</p>
          <p className="text-slate-500 text-sm">
            {order.shippingDetails.city}, {order.shippingDetails.postalCode}
          </p>
          <p className="text-slate-500 text-sm">{order.shippingDetails.country}</p>
        </div>

        {/* Order Details status card */}
        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm">
          <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-4 border-b border-slate-50 pb-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600" />
            Order Metadata
          </h3>
          <div className="flex flex-col gap-2 text-sm text-slate-500 font-semibold">
            <div className="flex justify-between">
              <span>Date Placed</span>
              <span className="text-slate-800">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Order Status</span>
              <span className="text-indigo-600 uppercase text-xs font-extrabold bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full">
                {order.status}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Payment Type</span>
              <span className="text-slate-800 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                Cash on Delivery (Simulated)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Items Grid summary */}
      <div className="bg-white border border-slate-200/50 p-6 rounded-3xl shadow-sm mb-8">
        <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-6 pb-2 border-b border-slate-50 flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-indigo-600" />
          Receipt Items
        </h3>

        <div className="flex flex-col gap-4 divide-y divide-slate-100">
          {order.items.map((item) => (
            <div key={item._id} className="pt-4 first:pt-0 flex justify-between items-center text-sm">
              <div className="flex flex-col">
                <span className="font-bold text-slate-800">{item.name}</span>
                <span className="text-xs font-semibold text-slate-400">
                  ₹{item.price.toLocaleString()} x {item.quantity}
                </span>
              </div>
              <span className="font-extrabold text-slate-800 text-base">
                ₹{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-150 pt-6 mt-6 flex justify-between items-end">
          <span className="font-extrabold text-slate-500 text-sm uppercase">Total Charged</span>
          <span className="text-3xl font-black text-slate-900">
            ₹{order.totalAmount.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          to="/products"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow hover:shadow-indigo-600/10 flex items-center justify-center gap-2 group"
        >
          Browse More Products
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
        </Link>
        <Link
          to="/profile"
          className="border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center"
        >
          View Order History
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;
