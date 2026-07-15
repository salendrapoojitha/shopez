import React from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto border-t border-slate-800">
      {/* Scroll to Top bar */}
      <button
        onClick={scrollToTop}
        className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 text-xs uppercase tracking-wider transition-all"
      >
        Back to top
      </button>

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">ShopEZ E-Commerce</h3>
          <p className="text-sm leading-relaxed mb-4">
            ShopEZ is a clean, academic MERN stack application demonstrating robust state-management, secure JWT authorization, cart synchronizations, and an automated admin workflow.
          </p>
          <span className="text-xs bg-slate-800 border border-slate-700 text-slate-300 px-2.5 py-1 rounded">
            Environment: Local In-Memory DB
          </span>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/products" className="hover:text-white transition-all">All Products</a>
            </li>
            <li>
              <a href="/products?category=Electronics" className="hover:text-white transition-all">Electronics</a>
            </li>
            <li>
              <a href="/products?category=Fashion" className="hover:text-white transition-all">Fashion Wear</a>
            </li>
            <li>
              <a href="/cart" className="hover:text-white transition-all">Shopping Cart</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Developed For</h3>
          <p className="text-sm leading-relaxed">
            Academic Project Demonstration
            <br />
            Prioritizing end-to-end full stack mechanics:
            <br />
            <span className="text-indigo-400">React + Express + MongoDB</span>
          </p>
          <p className="text-xs text-slate-500 mt-4">
            &copy; {new Date().getFullYear()} ShopEZ Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
