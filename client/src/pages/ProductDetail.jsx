import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ChevronLeft, ShoppingCart, ShieldCheck, Truck, RefreshCw, AlertTriangle } from 'lucide-react';
import API_URL from '../utils/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [feedback, setFeedback] = useState({ success: null, message: '' });

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error('Error fetching product details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleQuantityChange = (val) => {
    const newVal = Number(val);
    if (newVal < 1 || newVal > (product?.stock || 1)) return;
    setQuantity(newVal);
  };

  const handleAddToCart = async () => {
    if (!user) {
      setFeedback({ success: false, message: 'Please log in to add items to your cart.' });
      return;
    }
    
    setAdding(true);
    setFeedback({ success: null, message: '' });
    
    const res = await addToCart(product._id, quantity);
    
    if (res.success) {
      setFeedback({ success: true, message: `Successfully added ${quantity} item(s) to cart!` });
    } else {
      setFeedback({ success: false, message: res.message });
    }
    setAdding(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
        <h3 className="font-extrabold text-slate-800 text-lg mb-2">Product Not Found</h3>
        <p className="text-slate-400 text-sm mb-6">
          The requested product may have been removed or does not exist in the database catalog.
        </p>
        <Link
          to="/products"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      {/* Back to list Link */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 font-semibold text-sm mb-8 transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to listings
      </button>

      <div className="flex flex-col lg:flex-row gap-12 bg-white border border-slate-200/50 p-6 md:p-10 rounded-3xl shadow-sm">
        {/* Left: Image Container */}
        <div className="w-full lg:w-1/2 flex items-center justify-center bg-slate-50 border border-slate-100 rounded-2xl p-6 h-96 md:h-[28rem]">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-contain max-w-full max-h-full rounded-lg hover:scale-[1.02] transition-transform duration-300"
          />
        </div>

        {/* Right: Product Details info */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase font-bold tracking-widest bg-indigo-50 border border-indigo-200 text-indigo-700 w-fit px-3 py-1 rounded-full">
              {product.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
              {product.name}
            </h1>
            <div className="text-2xl md:text-3xl font-black text-slate-900">
              ₹{product.price.toLocaleString()}
            </div>
            <p className="text-slate-500 leading-relaxed text-sm md:text-base border-t border-slate-100 pt-4">
              {product.description}
            </p>
          </div>

          {/* Add to Cart Actions */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <div className="flex flex-wrap items-center gap-6 mb-6">
              {product.stock > 0 ? (
                <>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 uppercase">Quantity</span>
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                      <button
                        onClick={() => handleQuantityChange(quantity - 1)}
                        disabled={quantity <= 1}
                        className="px-3.5 py-2 font-bold text-slate-500 hover:bg-slate-100 disabled:opacity-40 transition-all"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        max={product.stock}
                        value={quantity}
                        onChange={(e) => handleQuantityChange(e.target.value)}
                        className="w-12 text-center bg-transparent border-none text-slate-800 text-sm font-bold focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        onClick={() => handleQuantityChange(quantity + 1)}
                        disabled={quantity >= product.stock}
                        className="px-3.5 py-2 font-bold text-slate-500 hover:bg-slate-100 disabled:opacity-40 transition-all"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Only <strong className="text-slate-800 font-bold">{product.stock}</strong> left in stock
                  </span>
                </>
              ) : (
                <span className="text-rose-600 bg-rose-50 border border-rose-100 font-extrabold text-xs uppercase px-3 py-1.5 rounded-lg tracking-wider">
                  Temporarily Out Of Stock
                </span>
              )}
            </div>

            {/* Action buttons */}
            {product.stock > 0 && (
              <div className="flex flex-col gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={adding}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-lg hover:shadow-indigo-600/20 flex items-center justify-center gap-2 group"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {adding ? 'Adding...' : 'Add to Cart'}
                </button>

                {feedback.message && (
                  <div
                    className={`text-xs font-bold p-3.5 rounded-xl border text-center animate-in fade-in duration-200 ${
                      feedback.success
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {feedback.message}
                    {!user && (
                      <Link to="/login" className="underline block mt-1 hover:text-rose-800">
                        Login now
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Highlights & Guarantees */}
          <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6 mt-8 text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="flex flex-col items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              Secure Checkout
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Truck className="w-5 h-5 text-indigo-500" />
              Fast Delivery
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <RefreshCw className="w-5 h-5 text-indigo-500" />
              Easy Returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
