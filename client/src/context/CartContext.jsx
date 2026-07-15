import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import API_URL from '../utils/api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { token, user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  // Fetch cart from backend whenever token / user changes
  const fetchCart = async () => {
    if (!token) {
      setCart({ items: [] });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/cart`);
      setCart(res.data);
    } catch (err) {
      console.error('Error fetching cart from DB', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [token, user]);

  // Add item to cart
  const addToCart = async (productId, quantity = 1) => {
    if (!token) {
      return { success: false, message: 'Please login to add items to cart' };
    }
    try {
      const res = await axios.post(`${API_URL}/api/cart`, {
        productId,
        quantity,
      });
      setCart(res.data);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to add item to cart',
      };
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    if (!token) return { success: false };
    try {
      const res = await axios.put(`${API_URL}/api/cart/${productId}`, {
        quantity,
      });
      setCart(res.data);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to update quantity',
      };
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    if (!token) return { success: false };
    try {
      const res = await axios.delete(`${API_URL}/api/cart/${productId}`);
      setCart(res.data);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to remove item',
      };
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    if (!token) {
      setCart({ items: [] });
      return;
    }
    try {
      const res = await axios.delete(`${API_URL}/api/cart`);
      setCart({ items: [] });
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to clear cart',
      };
    }
  };

  // Derived properties
  const cartItemsCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;
  
  const cartSubtotal = cart?.items?.reduce((total, item) => {
    const price = item.product?.price || 0;
    return total + price * item.quantity;
  }, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartItemsCount,
        cartSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
