import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('atelier_cart')) || []; } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('atelier_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, qty = 1, size = null, color = null) => {
    setCart(prev => {
      const key = `${product._id}-${size}-${color}`;
      const exists = prev.find(i => `${i._id}-${i.size}-${i.color}` === key);
      if (exists) {
        return prev.map(i => `${i._id}-${i.size}-${i.color}` === key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { ...product, qty, size, color }];
    });
  };

  const updateQty = (id, qty, size, color) => {
    if (qty < 1) return removeItem(id, size, color);
    setCart(prev => prev.map(i =>
      i._id === id && i.size === size && i.color === color ? { ...i, qty } : i
    ));
  };

  const removeItem = (id, size, color) => {
    setCart(prev => prev.filter(i => !(i._id === id && i.size === size && i.color === color)));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
