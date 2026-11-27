import { useState } from "react";

export default function useCart() {
  const [cart, setCart] = useState([]);

  // Item add karo (same product dobara aaye to qty badho)
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Item hatao
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  // Qty +1
  const incrementQty = (id) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  };

  // Qty -1 (1 se neeche nahi)
  const decrementQty = (id) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i
      )
    );
  };

  const clearCart = () => setCart([]);

  // Total items count (badge ke liye)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // Total price (checkout ke liye)
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    incrementQty,
    decrementQty,
    clearCart,
  };
}