import "./CartPage.css";
import { books } from "../../../entities/book";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartPage() {
  const items = books.slice(0, 2).map((book) => ({ book, qty: 1 }));
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.book.price * item.qty, 0);

  return (
    <section className="page">
      <h1>Корзина</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <CartItem key={item.book.id} book={item.book} qty={item.qty} />
          ))}
        </div>
        <CartSummary count={count} total={total} />
      </div>
    </section>
  );
}
