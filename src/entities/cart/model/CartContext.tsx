import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

type CartState = Record<string, number>;

const STORAGE_KEY = "literatoria.cart.v1";

interface CartContextValue {
  cart: CartState;
  count: number;
  addToCart: (bookId: string, qty?: number) => void;
  setQuantity: (bookId: string, qty: number) => void;
  removeFromCart: (bookId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCart(): CartState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};

    const clean: CartState = {};
    Object.entries(parsed).forEach(([id, value]) => {
      const qty = Math.floor(Number(value));
      if (qty > 0) clean[id] = Math.min(qty, 99);
    });
    return clean;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(loadCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* localStorage может быть недоступен — работаем в памяти */
    }
  }, [cart]);

  const value = useMemo<CartContextValue>(() => {
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

    return {
      cart,
      count,
      addToCart: (bookId, qty = 1) =>
        setCart((prev) => ({
          ...prev,
          [bookId]: Math.min((prev[bookId] ?? 0) + qty, 99),
        })),
      setQuantity: (bookId, qty) =>
        setCart((prev) => {
          const next = { ...prev };
          if (qty <= 0) delete next[bookId];
          else next[bookId] = Math.min(qty, 99);
          return next;
        }),
      removeFromCart: (bookId) =>
        setCart((prev) => {
          const next = { ...prev };
          delete next[bookId];
          return next;
        }),
      clearCart: () => setCart({}),
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
