import React, { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // array of product objects

  function addToCart(product) {
    setItems((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev; // sudah ada, tidak dobel
      return [...prev, product];
    });
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  }

  function isInCart(productId) {
    return items.some((p) => p.id === productId);
  }

  function toggleCart(product) {
    if (isInCart(product.id)) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
  }

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, isInCart, toggleCart }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}
