import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { sumQuantity } from "./totals";
import type { PersistedCart } from "./types";
import { isRecord, isString } from "../../../shared/lib/guards";
import { CART_STORAGE_KEY } from "../../../shared/lib/storageKeys";

type CartState = Record<string, number>;

export const MAX_QTY = 10;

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
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return {};

    const clean: CartState = {};
    parsed.forEach((entry) => {
      if (!isRecord(entry) || !isString(entry.productId)) return;
      const qty = Math.floor(Number(entry.quantity));
      if (qty > 0) clean[entry.productId] = Math.min(qty, MAX_QTY);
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
      const persisted: PersistedCart = Object.entries(cart).map(
        ([productId, quantity]) => ({ productId, quantity })
      );
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(persisted));
    } catch {
    }
  }, [cart]);

  const value = useMemo<CartContextValue>(() => {
    const count = sumQuantity(cart);

    return {
      cart,
      count,
      addToCart: (bookId, qty = 1) =>
        setCart((prev) => ({
          ...prev,
          [bookId]: Math.min((prev[bookId] ?? 0) + qty, MAX_QTY),
        })),
      setQuantity: (bookId, qty) =>
        setCart((prev) => {
          const next = { ...prev };
          if (qty <= 0) delete next[bookId];
          else next[bookId] = Math.min(qty, MAX_QTY);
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
