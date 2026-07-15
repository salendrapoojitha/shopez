import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { CreditCard, Truck, ChevronLeft, ShieldCheck, AlertCircle } from 'lucide-react';
import API_URL from '../utils/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartSubtotal, cartItemsCount, clearCart } = useCart();

  // Form states
  const [shippingDetails, setShippingDetails] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'mock'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Redirect to cart if empty
  useEffect(() => {
    if (!submitting && (!cart?.items || cart.items.length === 0)) {
      navigate('/cart');
    }
  }, [cart, navigate, submitting]);

  const handleChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { address, city, postalCode, country } = shippingDetails;
    if (!address.trim() || !city.trim() || !postalCode.trim() || !country.trim()) {
      setError('Please fill in all shipping detail fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/api/orders`, {
        shippingDetails,
        paymentMethod,
      });

      // Clear local/db cart state
      await clearCart();

      // Redirect to Order Confirmation page with order ID
      navigate(`/order-confirmation/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <Link
        to="/cart"
        className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 font-semibold text-sm mb-8 transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
        Return to cart
      </Link>

      <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">Checkout</h1>
      <p className="text-slate-500 text-sm mb-8">
        Complete your delivery address and choose a simulated payment option.
      </p>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Shipping Details + Payment forms */}
        <form onSubmit={handleSubmit} className="w-full lg:w-2/3 flex flex-col gap-6">
          {/* Shipping Form Card */}
          <div className="bg-white border border-slate-200/50 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="font-extrabold text-slate-800 text-lg mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
              <Truck className="w-5 h-5 text-indigo-600" />
              Shipping Address
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={shippingDetails.address}
                  onChange={handleChange}
                  placeholder="e.g. 123 Main St, Apartment 4B"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">City</label>
                <input
                  type="text"
                  name="city"
                  value={shippingDetails.city}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Postal / ZIP Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={shippingDetails.postalCode}
                  onChange={handleChange}
                  placeholder="e.g. 400001"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Country</label>
                <input
                  type="text"
                  name="country"
                  value={shippingDetails.country}
                  onChange={handleChange}
                  placeholder="e.g. India"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="bg-white border border-slate-200/50 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="font-extrabold text-slate-800 text-lg mb-6 pb-3 border-b border-slate-100 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              Simulated Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`flex gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-indigo-500 bg-indigo-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-indigo-600 focus:outline-none"
                />
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-sm text-slate-800">Cash on Delivery</span>
                  <span className="text-xs text-slate-400">Pay inside the hand when your order arrives.</span>
                </div>
              </label>

              <label
                className={`flex gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'mock'
                    ? 'border-indigo-500 bg-indigo-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="mock"
                  checked={paymentMethod === 'mock'}
                  onChange={() => setPaymentMethod('mock')}
                  className="mt-1 accent-indigo-600 focus:outline-none"
                />
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-sm text-slate-800">Instant Mock Pay</span>
                  <span className="text-xs text-slate-400">Simulate sandbox authorization (instant confirm).</span>
                </div>
              </label>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-rose-700 bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs font-semibold">
              <AlertCircle className="w-4 h-4 text-rose-500" />
              {error}
            </div>
          )}

          {/* Place Order CTA */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-indigo-600/10 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {submitting ? 'Verifying inventory & stock...' : 'Confirm and Place Order'}
          </button>
        </form>

        {/* Right: Items Checklist Summary */}
        <div className="w-full lg:w-1/3 bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm">
          <h2 className="font-extrabold text-slate-800 text-lg mb-6 pb-3 border-b border-slate-100">
            Checkout Items
          </h2>

          <div className="flex flex-col gap-4 divide-y divide-slate-100 mb-6 max-h-80 overflow-y-auto pr-2">
            {cart?.items?.map((item) => {
              const product = item.product;
              if (!product) return null;

              return (
                <div key={product._id} className="pt-4 first:pt-0 flex gap-3 justify-between items-center text-sm">
                  <div className="flex gap-3 items-center">
                    <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded-lg bg-slate-50 border" />
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 line-clamp-1">{product.name}</span>
                      <span className="text-xs font-semibold text-slate-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-slate-800 shrink-0">
                    ₹{(product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-150 pt-4 flex justify-between items-end">
            <span className="text-xs font-bold text-slate-400 uppercase">Subtotal</span>
            <span className="text-2xl font-black text-slate-900">
              ₹{cartSubtotal.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
