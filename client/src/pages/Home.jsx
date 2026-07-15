import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, ArrowRight, Smartphone, Shirt, Home as HomeIcon, Trophy, BookOpen } from 'lucide-react';
import API_URL from '../utils/api';

const categories = [
  { name: 'Electronics', icon: Smartphone, color: 'bg-blue-500/10 text-blue-600 border-blue-200' },
  { name: 'Fashion', icon: Shirt, color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200' },
  { name: 'Home & Kitchen', icon: HomeIcon, color: 'bg-amber-500/10 text-amber-600 border-amber-200' },
  { name: 'Sports & Outdoors', icon: Trophy, color: 'bg-purple-500/10 text-purple-600 border-purple-200' },
  { name: 'Books', icon: BookOpen, color: 'bg-rose-500/10 text-rose-600 border-rose-200' },
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/products?limit=4`);
        setFeaturedProducts(res.data.products);
      } catch (err) {
        console.error('Error fetching featured products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 px-8 md:px-16 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-12 rounded-b-[2rem] shadow-xl">
        <div className="md:w-1/2 flex flex-col gap-6 z-10">
          <div className="inline-flex items-center gap-1.5 self-center md:self-start bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Vibrant Store Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Premium Shopping <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          <p className="text-slate-300 max-w-md leading-relaxed text-sm md:text-base">
            Discover a curated collection of premium products across multiple categories. Real-time catalog filters, instant shopping cart persistence, and simulated express checkout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2 justify-center md:justify-start">
            <Link
              to="/products"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-indigo-600/30 flex items-center justify-center gap-2 group"
            >
              Browse Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
            </Link>
            <a
              href="#categories"
              className="border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Decorative Grid Image */}
        <div className="md:w-1/2 flex justify-center relative">
          <div className="absolute w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -top-10 -left-10 animate-pulse"></div>
          <div className="absolute w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -bottom-10 -right-10 animate-pulse"></div>
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
            alt="Vibrant Product Showcase"
            className="w-full max-w-sm rounded-2xl shadow-2xl border border-slate-800 transform hover:rotate-3 transition-all duration-300"
          />
        </div>
      </section>

      {/* Categories Shortcuts */}
      <section id="categories" className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Explore Categories</h2>
        <p className="text-slate-500 text-sm mb-10 max-w-md mx-auto">
          Browse items by category quickly. Filter the inventory dynamically.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center gap-4 bg-white border border-slate-100 hover:border-slate-200 p-6 rounded-2xl w-40 hover-scale shadow-sm"
              >
                <div className={`p-4 rounded-xl border ${cat.color} transition-all`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-700 text-sm">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Featured Releases</h2>
            <p className="text-slate-500 text-sm mt-1">
              Top trending selections cataloged today.
            </p>
          </div>
          <Link
            to="/products"
            className="text-indigo-600 hover:text-indigo-800 font-bold text-sm flex items-center gap-1 group"
          >
            View all items
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <div
                key={prod._id}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover-scale flex flex-col justify-between"
              >
                <div>
                  <div className="relative rounded-xl overflow-hidden bg-slate-100 mb-4 h-48 flex items-center justify-center">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="object-cover w-full h-full"
                    />
                    <span className="absolute top-2 left-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wide">
                      {prod.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 line-clamp-1 mb-1">{prod.name}</h3>
                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">
                    {prod.description}
                  </p>
                </div>
                <div className="flex justify-between items-center border-t border-slate-50 pt-3 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Price</span>
                    <span className="font-extrabold text-slate-800">₹{prod.price.toLocaleString()}</span>
                  </div>
                  <Link
                    to={`/products/${prod._id}`}
                    className="bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white font-semibold text-xs px-3.5 py-2 rounded-xl transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
