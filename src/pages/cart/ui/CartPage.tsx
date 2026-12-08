import "./CartPage.css";
import { Link } from "react-router-dom";
import { books } from "../../../entities/book";
import { useCart } from "../../../entities/cart";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartPage() {
  const { cart, setQuantity, removeFromCart } = useCart();

  const items = Object.keys(cart).flatMap((id) => {
    const book = books.find((item) => item.id === id);
    return book ? [{ book, qty: cart[id] }] : [];
  });

  if (!items.length) {
    return (
      <section className="page">
        <p className="eyebrow">Книжный магазин</p>
        <h1>Корзина</h1>
        <div className="cart-empty">
          <h2>Корзина пуста</h2>
          <p className="muted">Добавьте книги из каталога.</p>
          <Link className="btn btn-primary" to="/">
            Перейти в каталог
          </Link>
        </div>
      </section>
    );
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.book.price * item.qty, 0);

  return (
    <section className="page">
      <p className="eyebrow">Книжный магазин</p>
      <h1>Корзина</h1>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map(({ book, qty }, index) => (
            <CartItem
              key={book.id}
              book={book}
              qty={qty}
              number={index + 1}
              onIncrease={() => setQuantity(book.id, qty + 1)}
              onDecrease={() => setQuantity(book.id, qty - 1)}
              onRemove={() => removeFromCart(book.id)}
            />
          ))}
        </div>
        <CartSummary count={count} total={total} />
      </div>
    </section>
  );
}
