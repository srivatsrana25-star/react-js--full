import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const changeQty = (id, step) =>
    setItems((list) =>
      list.map((i) => (i.id === id ? { ...i, qty: i.qty + step } : i)).filter((i) => i.qty > 0)
    );

  const addToCart = ({ id, title, price, thumbnail }) =>
    setItems((list) =>
      list.some((i) => i.id === id)
        ? list.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
        : [...list, { id, title, price, thumbnail, qty: 1 }]
    );

  const removeItem = (id) => setItems((list) => list.filter((i) => i.id !== id));

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, count, total, addToCart, changeQty, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
