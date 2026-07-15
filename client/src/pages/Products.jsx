import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Search, ChevronLeft, ChevronRight, Filter, ShoppingBag } from 'lucide-react';
import API_URL from '../utils/api';

const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Sports & Outdoors', 'Books'];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States syncing from URL
  const selectedCategory = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const currentPage = Number(searchParams.get('page')) || 1;

  // Local query states (for typing)
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Products response state
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);

  // Synchronize local search input when URL changes
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Fetch products from backend on search/category/page change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory && selectedCategory !== 'All') {
          queryParams.append('category', selectedCategory);
        }
        if (searchQuery) {
          queryParams.append('search', searchQuery);
        }
        queryParams.append('page', currentPage.toString());
        queryParams.append('limit', '8'); // 8 items per page is perfect for the grid

        const res = await axios.get(`${API_URL}/api/products?${queryParams.toString()}`);
        setProducts(res.data.products);
        setTotalPages(res.data.pages || 1);
        setTotalProducts(res.data.totalProducts || 0);
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchQuery, currentPage]);

  const handleCategorySelect = (cat) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('category', cat);
    newParams.set('page', '1'); // Reset to first page
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (localSearch.trim()) {
      newParams.set('search', localSearch.trim());
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1'); // Reset page
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm shrink-0">
          <div className="flex items-center gap-2 font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-6 border-b border-slate-100 pb-3">
            <Filter className="w-4 h-4 text-indigo-600" />
            Filter Catalog
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 mb-2">Category</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`text-left text-sm py-2 px-3 rounded-xl font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Catalog Main Panel */}
        <main className="flex-1 w-full">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-8 bg-white border border-slate-200/50 p-4 rounded-2xl shadow-sm">
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <input
                type="text"
                placeholder="Search catalog..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200/80 focus:border-indigo-500 rounded-xl py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:bg-white transition-all"
              />
              <Search className="absolute left-3.5 top-3 text-slate-400 w-4 h-4" />
            </form>
            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-semibold text-slate-500 bg-slate-50/70 border border-slate-100 rounded-xl px-4 py-2 shrink-0">
              <span>Results: <strong className="text-slate-800">{totalProducts}</strong> items</span>
              {searchQuery && (
                <button
                  onClick={() => {
                    const newParams = new URLSearchParams(searchParams);
                    newParams.delete('search');
                    setSearchParams(newParams);
                  }}
                  className="text-rose-600 hover:underline border-l border-slate-200 pl-3.5 ml-2"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>

          {/* Catalog Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-40">
              <div className="spinner"></div>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 text-lg mb-2">No Products Found</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">
                No inventory fits your filter preferences right now. Check other categories or adjust search terms.
              </p>
              <button
                onClick={() => setSearchParams({})}
                className="mt-6 bg-indigo-50 border border-indigo-200/50 hover:bg-indigo-100 text-indigo-700 font-semibold px-5 py-2 rounded-xl transition-all"
              >
                Reset Catalog Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <div
                    key={prod._id}
                    className="bg-white border border-slate-200/60 rounded-2xl p-4 shadow-sm hover-scale flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative rounded-xl overflow-hidden bg-slate-50 mb-4 h-48 flex items-center justify-center border border-slate-100">
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          className="object-cover w-full h-full"
                        />
                        <span className="absolute top-2 left-2 bg-indigo-50 border border-indigo-200/60 text-indigo-700 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wide">
                          {prod.category}
                        </span>
                        {prod.stock === 0 && (
                          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px] flex items-center justify-center text-white font-bold text-xs uppercase tracking-wider">
                            Out Of Stock
                          </div>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-800 line-clamp-1 mb-1" title={prod.name}>
                        {prod.name}
                      </h3>
                      <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">
                        {prod.description}
                      </p>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Price</span>
                        <span className="font-extrabold text-slate-800 text-lg">₹{prod.price.toLocaleString()}</span>
                      </div>
                      <Link
                        to={`/products/${prod._id}`}
                        className="bg-slate-100 hover:bg-indigo-600 text-slate-700 hover:text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-12 bg-white border border-slate-200/50 p-3 rounded-2xl shadow-sm w-fit mx-auto">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="text-sm font-semibold text-slate-600 px-4 border-r border-l border-slate-100">
                    Page <strong className="text-slate-800">{currentPage}</strong> of {totalPages}
                  </div>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-xl text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
