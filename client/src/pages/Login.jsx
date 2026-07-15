import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Key, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Parse redirect path if it exists
  const redirect = new URLSearchParams(location.search).get('redirect') || '/';

  // Redirect if already logged in
  useEffect(() => {
    if (!loading && user) {
      navigate(redirect);
    }
  }, [user, loading, navigate, redirect]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { email, password } = formData;
    if (!email.trim() || !password.trim()) {
      setError('Please provide email and password.');
      return;
    }

    setSubmitting(true);
    const res = await login(email, password);

    if (res.success) {
      navigate(redirect);
    } else {
      setError(res.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-16 px-6">
      <div className="bg-white border border-slate-200/60 p-8 rounded-3xl shadow-md flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex flex-col items-center text-center gap-2 mb-8">
            <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Welcome to ShopEZ
            </span>
            <p className="text-slate-400 text-xs">
              Log in to your account to persist your shopping cart and view order history.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="user@shopez.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-slate-400" />
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-rose-700 bg-rose-50 border border-rose-100 p-3.5 rounded-xl text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow hover:shadow-indigo-600/10 flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              {submitting ? 'Checking credentials...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* Register suggestion */}
        <div className="text-center text-xs font-semibold text-slate-500 border-t border-slate-100 pt-6 mt-8">
          Don't have an account?{' '}
          <Link
            to={`/register${redirect !== '/' ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}
            className="text-indigo-600 hover:underline font-bold"
          >
            Create an account
          </Link>
        </div>
      </div>

      {/* Demo Credentials Alert Box */}
      <div className="mt-6 bg-slate-100/70 border border-slate-200 p-4 rounded-2xl text-xs flex flex-col gap-2 font-semibold text-slate-600">
        <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Academic Demo Accounts:</span>
        <div className="flex justify-between border-b border-slate-200/50 pb-1.5">
          <span>Customer: <strong className="text-indigo-600">user@shopez.com</strong></span>
          <span>Password: <strong className="text-slate-800">User123!</strong></span>
        </div>
        <div className="flex justify-between">
          <span>Admin: <strong className="text-indigo-600">admin@shopez.com</strong></span>
          <span>Password: <strong className="text-slate-800">Admin123!</strong></span>
        </div>
      </div>
    </div>
  );
};

export default Login;
