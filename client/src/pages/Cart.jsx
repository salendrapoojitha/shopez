import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, RefreshCw } from 'lucide-react';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, cartSubtotal, cartItemsCount } = useCart();
  const [updatingId, setUpdatingId] = useState(null);

  const handleQtyChange = async (productId, quantity, maxStock) => {
    if (quantity < 1) return;
    if (quantity > maxStock) return;
    
    setUpdatingId(productId);
    await updateQuantity(productId, quantity);
    setUpdatingId(null);
  };

  const handleRemove = async (productId) => {
    setUpdatingId(productId);
    await removeFromCart(productId);
    setUpdatingId(null);
  };

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="font-extrabold text-slate-800 text-lg mb-2">Your Cart is Empty</h3>
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Looks like you haven't added anything to your cart yet. Explore our premium store collections today!
        </p>
        <Link
          to="/products"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-all shadow hover:shadow-indigo-600/10 block text-center"
        >
          Browse Store Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">Shopping Cart</h1>
      <p className="text-slate-500 text-sm mb-8">
        Review your items, quantities, and proceed to simulated payment.
      </p>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Cart Items List */}
        <div className="w-full lg:w-2/3 flex flex-col gap-4">
          <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm flex flex-col divide-y divide-slate-100">
            {cart.items.map((item) => {
              const product = item.product;
              if (!product) return null; // Safe guard in case product was seeded or deleted
              
              return (
                <div key={product._id} className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                  {/* Thumbnail and title */}
                  <div className="flex gap-4 items-center">
                    <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shrink-0 flex items-center justify-center">
                      <img src={product.imageUrl} alt={product.name} className="object-cover w-full h-full" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-slate-400">{product.category}</span>
                      <Link to={`/products/${product._id}`} className="font-bold text-slate-800 hover:text-indigo-600 transition-colors line-clamp-1">
                        {product.name}
                      </Link>
                      <span className="text-sm font-semibold text-slate-500 mt-1">₹{product.price.toLocaleString()} each</span>
                    </div>
                  </div>

                  {/* Quantity adjustments + remove action */}
                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                      <button
                        onClick={() => handleQtyChange(product._id, item.quantity - 1, product.stock)}
                        disabled={item.quantity <= 1 || updatingId === product._id}
                        className="p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition-all"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center text-slate-800 text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQtyChange(product._id, item.quantity + 1, product.stock)}
                        disabled={item.quantity >= product.stock || updatingId === product._id}
                        className="p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-col items-end shrink-0 min-w-24">
                      <span className="font-extrabold text-slate-800">
                        ₹{(product.price * item.quantity).toLocaleString()}
                      </span>
                      {product.stock < item.quantity && (
                        <span className="text-[10px] text-rose-600 font-bold">Only {product.stock} available</span>
                      )}
                    </div>

                    <button
                      onClick={() => handleRemove(product._id)}
                      disabled={updatingId === product._id}
                      className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center bg-slate-100/50 border border-slate-200/50 p-4 rounded-xl">
            <button
              onClick={clearCart}
              className="text-rose-600 hover:text-rose-800 hover:underline text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear entire cart
            </button>
            <Link to="/products" className="text-indigo-600 hover:text-indigo-800 hover:underline text-xs font-bold uppercase tracking-wider">
              Continue shopping
            </Link>
          </div>
        </div>

        {/* Right: Summary Card */}
        <div className="w-full lg:w-1/3 bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm">
          <h2 className="font-extrabold text-slate-800 text-lg mb-6 pb-3 border-b border-slate-100">
            Order Summary
          </h2>

          <div className="flex flex-col gap-4 text-sm font-semibold text-slate-500 mb-6">
            <div className="flex justify-between">
              <span>Total Items</span>
              <span className="text-slate-800">{cartItemsCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="text-emerald-600 font-bold uppercase tracking-wide text-xs bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                Free
              </span>
            </div>
            <hr className="border-slate-100" />
            <div className="flex justify-between items-end">
              <span className="text-slate-800">Subtotal Amount</span>
              <span className="text-2xl font-black text-slate-900">
                ₹{cartSubtotal.toLocaleString()}
              </span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-lg hover:shadow-indigo-600/10 flex items-center justify-center gap-2 group"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
