import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, LayoutDashboard, Menu, X, Search } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartItemsCount } = useCart();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass shadow-sm py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-indigo-600 group-hover:to-blue-600 transition-all duration-300">
          ShopEZ
        </span>
        <span className="text-[10px] uppercase font-semibold bg-indigo-50 border border-indigo-200 text-indigo-700 px-1.5 py-0.5 rounded tracking-widest font-mono">
          v1.0
        </span>
      </Link>

      {/* Search Bar (Desktop) */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex relative w-96">
        <input
          type="text"
          placeholder="Search products, categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-100 hover:bg-slate-200/70 focus:bg-white text-slate-800 text-sm px-4 py-2.5 pl-10 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
        />
        <Search className="absolute left-3.5 top-3 text-slate-400 w-4 h-4" />
      </form>

      {/* Nav Links (Desktop) */}
      <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
        <Link to="/products" className="hover:text-indigo-600 transition-all">
          Browse Store
        </Link>

        {/* Cart Icon */}
        <Link to="/cart" className="relative p-2 text-slate-700 hover:text-indigo-600 transition-all flex items-center">
          <ShoppingCart className="w-5 h-5" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm">
              {cartItemsCount}
            </span>
          )}
        </Link>

        {/* Admin Dashboard link */}
        {user?.isAdmin && (
          <Link
            to="/admin"
            className="flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/50 px-3 py-1.5 rounded-full transition-all text-xs"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Admin Panel
          </Link>
        )}

        {/* User Actions */}
        {user ? (
          <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
            <Link to="/profile" className="flex items-center gap-2 hover:text-indigo-600 transition-all">
              <User className="w-4 h-4 text-slate-400" />
              <span>{user.name}</span>
            </Link>
            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-rose-600 transition-all"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 border-l border-slate-200 pl-6">
            <Link
              to="/login"
              className="text-slate-600 hover:text-indigo-600 px-3 py-1.5 rounded-lg transition-all"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>

      {/* Hamburger (Mobile) */}
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-700 p-2 focus:outline-none">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full glass shadow-lg border-t border-slate-100 p-6 flex flex-col gap-4 md:hidden z-40 animate-in fade-in slide-in-from-top-2 duration-200">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 text-slate-800 text-sm px-4 py-2.5 pl-10 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <Search className="absolute left-3.5 top-3 text-slate-400 w-4 h-4" />
          </form>

          <Link
            to="/products"
            onClick={() => setIsOpen(false)}
            className="text-slate-700 font-semibold hover:text-indigo-600 py-1"
          >
            Browse Store
          </Link>

          <Link
            to="/cart"
            onClick={() => setIsOpen(false)}
            className="text-slate-700 font-semibold hover:text-indigo-600 py-1 flex items-center justify-between"
          >
            <span>Shopping Cart</span>
            <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {cartItemsCount}
            </span>
          </Link>

          {user?.isAdmin && (
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="text-indigo-600 font-semibold hover:text-indigo-800 py-1 flex items-center gap-1.5"
            >
              <LayoutDashboard className="w-4 h-4" />
              Admin Panel
            </Link>
          )}

          <hr className="border-slate-150 my-1" />

          {user ? (
            <div className="flex flex-col gap-4">
              <Link
                to="/profile"
                onClick={() => setIsOpen(false)}
                className="text-slate-700 font-semibold hover:text-indigo-600 flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                Profile: {user.name}
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="text-rose-600 font-semibold flex items-center gap-2 text-left py-1"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-slate-700 font-semibold border border-slate-300 py-2.5 rounded-lg hover:bg-slate-50 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-indigo-600 text-white font-semibold py-2.5 rounded-lg shadow hover:bg-indigo-700 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
