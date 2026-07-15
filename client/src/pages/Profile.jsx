import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, Mail, ShieldAlert, Award, Calendar, Receipt, ChevronDown, ChevronUp } from 'lucide-react';
import API_URL from '../utils/api';

const Profile = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/auth/orders`);
        setOrders(res.data);
      } catch (err) {
        console.error('Error fetching user orders history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const toggleExpandOrder = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  // Status style helper
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'Confirmed':
        return 'bg-indigo-50 border-indigo-200 text-indigo-700';
      case 'Shipped':
        return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'Delivered':
        return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: User Account info */}
        <aside className="w-full lg:w-80 bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm shrink-0">
          <div className="flex flex-col items-center text-center gap-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold font-sans shadow-md">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="font-extrabold text-slate-800 text-lg">{user?.name}</h2>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Logged in Account
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-sm font-semibold text-slate-600">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[9px] uppercase text-slate-400 font-bold leading-none">Email Address</span>
                <span className="text-slate-800 text-xs truncate mt-0.5">{user?.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {user?.isAdmin ? (
                <>
                  <ShieldAlert className="w-4 h-4 text-indigo-600 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-indigo-500 font-bold leading-none">Access Privilege</span>
                    <span className="text-indigo-700 text-xs font-bold mt-0.5">Admin Staff Role</span>
                  </div>
                </>
              ) : (
                <>
                  <Award className="w-4 h-4 text-slate-400 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-slate-400 font-bold leading-none">Access Privilege</span>
                    <span className="text-slate-800 text-xs font-bold mt-0.5">Registered Customer</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </aside>

        {/* Right: Orders History */}
        <main className="flex-1 w-full">
          <h2 className="text-2xl font-extrabold text-slate-800 mb-6 tracking-tight flex items-center gap-2">
            <Receipt className="w-5.5 h-5.5 text-indigo-600" />
            Your Order History
          </h2>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="spinner"></div>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white border border-slate-200/50 p-12 text-center rounded-2xl shadow-sm">
              <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 text-base mb-1">No Orders Found</h3>
              <p className="text-slate-400 text-xs max-w-xs mx-auto mb-6">
                You haven't checked out any order invoices yet. Fill your shopping cart to begin.
              </p>
              <a
                href="/products"
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/50 px-5 py-2.5 rounded-xl font-semibold transition-all text-sm"
              >
                Go to Store
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order._id;
                
                return (
                  <div
                    key={order._id}
                    className="bg-white border border-slate-200/50 rounded-2xl shadow-sm overflow-hidden"
                  >
                    {/* Header Row */}
                    <div
                      onClick={() => toggleExpandOrder(order._id)}
                      className="p-5 flex flex-wrap justify-between items-center gap-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="flex gap-4 items-center">
                        <div className="flex flex-col">
                          <span className="text-[9px] uppercase font-bold text-slate-400">Order ID</span>
                          <span className="text-xs font-bold text-slate-700 font-mono">{order._id}</span>
                        </div>
                        <div className="flex flex-col border-l border-slate-100 pl-4">
                          <span className="text-[9px] uppercase font-bold text-slate-400">Date</span>
                          <span className="text-xs text-slate-600 font-semibold">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex flex-col border-l border-slate-100 pl-4">
                          <span className="text-[9px] uppercase font-bold text-slate-400">Total</span>
                          <span className="text-xs font-extrabold text-slate-800">
                            ₹{order.totalAmount.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`border text-[10px] uppercase font-extrabold px-3 py-1 rounded-full ${getStatusBadgeClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {/* Collapsible Details Content */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/50 animate-in slide-in-from-top duration-200">
                        {/* Shipping destination info */}
                        <div className="mb-4">
                          <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">
                            Shipping Destination
                          </span>
                          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                            {order.shippingDetails.address}, {order.shippingDetails.city},{' '}
                            {order.shippingDetails.postalCode}, {order.shippingDetails.country}
                          </p>
                        </div>

                        {/* Items list */}
                        <div>
                          <span className="text-[9px] uppercase font-bold text-slate-400 block mb-2">
                            Invoice Products
                          </span>
                          <div className="flex flex-col gap-2">
                            {order.items.map((item) => (
                              <div
                                key={item._id}
                                className="flex justify-between items-center text-xs bg-white border border-slate-100 p-2.5 rounded-lg"
                              >
                                <span className="font-bold text-slate-700">{item.name}</span>
                                <span className="text-slate-400 font-semibold shrink-0">
                                  ₹{item.price.toLocaleString()} x {item.quantity}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
