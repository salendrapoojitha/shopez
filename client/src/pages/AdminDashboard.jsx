import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Package, Receipt, Plus, Edit, Trash2, Check, X, ShieldAlert, BarChart3 } from 'lucide-react';
import API_URL from '../utils/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  
  // Tab control: 'products' or 'orders'
  const [activeTab, setActiveTab] = useState('products');

  // Lists
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Product Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null means create mode
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    imageUrl: '',
    stock: '',
  });

  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Fetch all products and orders
  const fetchData = async () => {
    setLoading(true);
    try {
      // 1. Fetch products (get all products, page limit high)
      const prodRes = await axios.get(`${API_URL}/api/products?limit=100`);
      setProducts(prodRes.data.products);

      // 2. Fetch all orders
      const orderRes = await axios.get(`${API_URL}/api/orders`);
      setOrders(orderRes.data);
    } catch (err) {
      console.error('Error fetching admin data', err);
      setFeedback({ type: 'error', message: 'Failed to fetch dashboard data.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.isAdmin) {
      fetchData();
    }
  }, [user]);

  // Open modal for Create Product
  const handleOpenCreate = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      price: '',
      description: '',
      category: '',
      imageUrl: '',
      stock: '',
    });
    setFeedback({ type: '', message: '' });
    setModalOpen(true);
  };

  // Open modal for Edit Product
  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      price: prod.price.toString(),
      description: prod.description,
      category: prod.category,
      imageUrl: prod.imageUrl,
      stock: prod.stock.toString(),
    });
    setFeedback({ type: '', message: '' });
    setModalOpen(true);
  };

  // Delete product action
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_URL}/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      setFeedback({ type: 'success', message: 'Product successfully deleted.' });
    } catch (err) {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Delete failed.' });
    }
  };

  // Submit product create/edit form
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    const price = Number(productForm.price);
    const stock = Number(productForm.stock);

    if (isNaN(price) || price < 0 || isNaN(stock) || stock < 0) {
      setFeedback({ type: 'error', message: 'Price and Stock must be positive numbers.' });
      return;
    }

    try {
      const payload = {
        ...productForm,
        price,
        stock,
      };

      if (editingProduct) {
        // Update product
        const res = await axios.put(`${API_URL}/api/products/${editingProduct._id}`, payload);
        setProducts(products.map((p) => (p._id === editingProduct._id ? res.data : p)));
        setFeedback({ type: 'success', message: 'Product updated successfully.' });
      } else {
        // Create product
        const res = await axios.post(`${API_URL}/api/products`, payload);
        setProducts([res.data, ...products]);
        setFeedback({ type: 'success', message: 'Product created successfully.' });
      }

      setTimeout(() => setModalOpen(false), 800);
    } catch (err) {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Product save failed.' });
    }
  };

  // Change order status action
  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      const res = await axios.put(`${API_URL}/api/orders/${orderId}/status`, {
        status: newStatus,
      });
      setOrders(orders.map((o) => (o._id === orderId ? { ...o, status: res.data.status } : o)));
      setFeedback({ type: 'success', message: `Order status updated to ${newStatus}` });
    } catch (err) {
      setFeedback({ type: 'error', message: err.response?.data?.message || 'Status update failed.' });
    }
  };

  // Form input changes
  const handleFormChange = (e) => {
    setProductForm({
      ...productForm,
      [e.target.name]: e.target.value,
    });
  };

  // Stats summaries
  const totalSales = orders.reduce((sum, o) => (o.status !== 'Pending' ? sum + o.totalAmount : sum), 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;

  // Protect route client-side just in case
  if (!user?.isAdmin) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h3 className="font-extrabold text-slate-800 text-lg mb-2">Access Denied</h3>
        <p className="text-slate-400 text-sm mb-6">
          You must be logged in as an administrator to access the ShopEZ dashboard.
        </p>
        <a
          href="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-all shadow"
        >
          Return to home
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <h1 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">Admin Dashboard</h1>
      <p className="text-slate-500 text-sm mb-8">
        Inventory catalog CRUD and live order status management panel.
      </p>

      {/* Top Summary Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-600">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Confirmed Sales</span>
            <span className="text-xl font-black text-slate-800">₹{totalSales.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-600">
            <Receipt className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400">All Orders</span>
            <span className="text-xl font-black text-slate-800">{orders.length}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-600">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400">Pending Orders</span>
            <span className="text-xl font-black text-slate-800">{pendingOrders}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-600">
            <Package className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400">Catalog Count</span>
            <span className="text-xl font-black text-slate-800">{products.length} items</span>
          </div>
        </div>
      </section>

      {/* Tabs Selector & Alert Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-8">
        <div className="flex bg-slate-100 border p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider py-2 px-4 rounded-lg transition-all ${
              activeTab === 'products' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            Manage Products
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider py-2 px-4 rounded-lg transition-all ${
              activeTab === 'orders' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            Customer Orders
          </button>
        </div>

        {/* Global Feedback notification bar */}
        {feedback.message && (
          <div
            className={`text-xs font-semibold px-4 py-2 border rounded-xl flex items-center gap-1.5 animate-in fade-in duration-200 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                : 'bg-rose-50 border-rose-100 text-rose-700'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            {feedback.message}
          </div>
        )}

        {/* Add Product CTA */}
        {activeTab === 'products' && (
          <button
            onClick={handleOpenCreate}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-sm hover:shadow flex items-center gap-1.5 self-end sm:self-auto transition-all"
          >
            <Plus className="w-4 h-4" />
            Create Product
          </button>
        )}
      </div>

      {/* Main content grid */}
      {loading ? (
        <div className="flex justify-center items-center py-40">
          <div className="spinner"></div>
        </div>
      ) : activeTab === 'products' ? (
        /* Products CRUD Section */
        <div className="bg-white border border-slate-200/50 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Image</th>
                  <th className="py-4 px-6">Name</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Stock</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {products.map((prod) => (
                  <tr key={prod._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-3 px-6">
                      <img src={prod.imageUrl} alt={prod.name} className="w-10 h-10 object-cover rounded-lg bg-slate-50 border" />
                    </td>
                    <td className="py-3 px-6">
                      <div className="font-bold text-slate-800 line-clamp-1 max-w-xs">{prod.name}</div>
                    </td>
                    <td className="py-3 px-6 text-xs">{prod.category}</td>
                    <td className="py-3 px-6 font-bold text-slate-900">₹{prod.price.toLocaleString()}</td>
                    <td className="py-3 px-6">
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          prod.stock === 0
                            ? 'bg-rose-50 text-rose-700 border border-rose-100'
                            : prod.stock <= 5
                            ? 'bg-amber-50 text-amber-700 border border-amber-100'
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        }`}
                      >
                        {prod.stock === 0 ? 'Out of stock' : `${prod.stock} left`}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => handleOpenEdit(prod)}
                          className="p-1.5 text-indigo-600 hover:bg-indigo-50 border border-indigo-100/30 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod._id)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 border border-rose-100/30 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Orders Management Section */
        <div className="bg-white border border-slate-200/50 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Order ID</th>
                  <th className="py-4 px-6">Customer</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Total Amount</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-center">Status Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs font-bold">{ord._id}</td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{ord.user?.name || 'Customer'}</span>
                        <span className="text-xs text-slate-400 font-semibold">{ord.user?.email || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-xs text-slate-500">
                      {new Date(ord.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">₹{ord.totalAmount.toLocaleString()}</td>
                    <td className="py-4 px-6 text-xs">
                      <span
                        className={`font-extrabold px-2.5 py-0.5 rounded-full border ${
                          ord.status === 'Pending'
                            ? 'bg-amber-50 border-amber-100 text-amber-700'
                            : ord.status === 'Confirmed'
                            ? 'bg-indigo-50 border-indigo-100 text-indigo-700'
                            : ord.status === 'Shipped'
                            ? 'bg-blue-50 border-blue-100 text-blue-700'
                            : 'bg-emerald-50 border-emerald-100 text-emerald-700'
                        }`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <select
                        value={ord.status}
                        onChange={(e) => handleOrderStatusChange(ord._id, e.target.value)}
                        className="mx-auto block text-xs bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-lg p-2 font-bold focus:outline-none transition-all"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CRUD Product Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-6 animate-in fade-in duration-200">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-xl w-full max-w-xl max-h-[90svh] overflow-y-auto p-6 md:p-8 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg">
                {editingProduct ? 'Edit Catalog Product' : 'Create New Catalog Product'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleProductSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={productForm.name}
                  onChange={handleFormChange}
                  placeholder="e.g. Aura Wireless Headphones"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Price (INR)</label>
                  <input
                    type="number"
                    name="price"
                    value={productForm.price}
                    onChange={handleFormChange}
                    placeholder="e.g. 5999"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Stock Count</label>
                  <input
                    type="number"
                    name="stock"
                    value={productForm.stock}
                    onChange={handleFormChange}
                    placeholder="e.g. 25"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Category</label>
                <select
                  name="category"
                  value={productForm.category}
                  onChange={handleFormChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all font-semibold"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Home & Kitchen">Home & Kitchen</option>
                  <option value="Sports & Outdoors">Sports & Outdoors</option>
                  <option value="Books">Books</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Product Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={productForm.imageUrl}
                  onChange={handleFormChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <textarea
                  name="description"
                  value={productForm.description}
                  onChange={handleFormChange}
                  placeholder="Describe specifications, qualities..."
                  rows="3"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all resize-none"
                  required
                ></textarea>
              </div>

              {feedback.message && (
                <div
                  className={`text-xs font-bold p-3 text-center border rounded-xl ${
                    feedback.type === 'success'
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
                      : 'bg-rose-50 border-rose-100 text-rose-700'
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <button
                type="submit"
                className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow hover:shadow-indigo-600/10 flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                {editingProduct ? 'Save Product Changes' : 'Publish Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
