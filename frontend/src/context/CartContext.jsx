import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { menuItems } from "../data/menuItems.js";

const CartContext = createContext(null);
const STORAGE_KEY = "bep-nha-cart";

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];

    return stored.flatMap((storedItem) => {
      const menuItem = menuItems.find((item) => item.id === storedItem.id);
      if (
        !menuItem ||
        !Number.isInteger(storedItem.quantity) ||
        storedItem.quantity <= 0
      ) {
        return [];
      }
      return [{ ...menuItem, quantity: storedItem.quantity }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const addItem = (menuItem) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === menuItem.id);
        if (existing) {
          return current.map((item) =>
            item.id === menuItem.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }
        return [...current, { ...menuItem, quantity: 1 }];
      });
    };

    const updateQuantity = (id, change) => {
      setItems((current) =>
        current
          .map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity + change }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    };

    const removeItem = (id) => {
      setItems((current) => current.filter((item) => item.id !== id));
    };

    return {
      items,
      addItem,
      updateQuantity,
      removeItem,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      total: items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      ),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart phải được sử dụng bên trong CartProvider.");
  }
  return context;
}
