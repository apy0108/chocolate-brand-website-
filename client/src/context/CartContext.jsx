import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart({ items: [] });
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data || { items: [] });
    } catch (error) {
      console.error('Error fetching cart', error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!user) return alert('Please login to add to cart');
    try {
      const res = await api.post('/cart', { productId, quantity });
      setCart(res.data);
      alert('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart', error);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      if (quantity <= 0) return removeFromCart(itemId);
      const res = await api.put(`/cart/${itemId}`, { quantity });
      setCart(res.data);
    } catch (error) {
      console.error('Error updating quantity', error);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      const res = await api.delete(`/cart/${itemId}`);
      setCart(res.data);
    } catch (error) {
      console.error('Error removing item', error);
    }
  };

  const clearCartState = () => {
    setCart({ items: [] });
  };

  const getCartTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => total + (item.productId.price * item.quantity), 0);
  };

  const getCartCount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, updateQuantity, removeFromCart, getCartTotal, getCartCount, clearCartState }}>
      {children}
    </CartContext.Provider>
  );
};
