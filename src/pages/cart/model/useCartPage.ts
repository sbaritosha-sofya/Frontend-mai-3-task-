import { books } from "../../../entities/book";
import { computeCartTotals, useCart } from "../../../entities/cart";
import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";

export function useCartPage() {
  const { cart, setQuantity, removeFromCart, clearCart } = useCart();
  useDocumentTitle("Корзина");

  const items = Object.keys(cart).flatMap((id) => {
    const book = books.find((item) => item.id === id);
    return book ? [{ book, qty: cart[id] }] : [];
  });

  const totals = computeCartTotals(items);
  const hasUnavailable = items.some((item) => !item.book.inStock);
  const isEmpty = items.length === 0;

  const increase = (id: string, qty: number) => setQuantity(id, qty + 1);
  const decrease = (id: string, qty: number) => setQuantity(id, qty - 1);

  return {
    items,
    count: totals.count,
    subtotal: totals.subtotal,
    fullPrice: totals.fullPrice,
    discount: totals.discount,
    hasUnavailable,
    isEmpty,
    clearCart,
    removeFromCart,
    increase,
    decrease,
  };
}
