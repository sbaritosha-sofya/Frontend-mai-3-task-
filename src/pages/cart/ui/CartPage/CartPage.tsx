import "./CartPage.css";
import { Link } from "react-router-dom";
import { useCartPage } from "../../model/useCartPage";
import { CartItem } from "../CartItem";
import { CartSummary } from "../CartSummary";

export function CartPage() {
  const {
    items,
    count,
    subtotal,
    fullPrice,
    discount,
    hasUnavailable,
    isEmpty,
    clearCart,
    removeFromCart,
    increase,
    decrease,
  } = useCartPage();

  if (isEmpty) {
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

  return (
    <section className="page">
      <p className="eyebrow">Книжный магазин</p>
      <div className="cart-head">
        <h1>Корзина</h1>
        <button
          className="cart-clear-icon"
          type="button"
          onClick={clearCart}
          aria-label="Очистить корзину"
          title="Очистить корзину"
        >
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16" />
            <path d="M9 7V5h6v2" />
            <path d="M6 7l1 13h10l1-13" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map(({ book, qty }, index) => (
            <CartItem
              key={book.id}
              book={book}
              qty={qty}
              number={index + 1}
              onIncrease={() => increase(book.id, qty)}
              onDecrease={() => decrease(book.id, qty)}
              onRemove={() => removeFromCart(book.id)}
            />
          ))}
        </div>
        <CartSummary
          count={count}
          fullPrice={fullPrice}
          discount={discount}
          total={subtotal}
          hasUnavailable={hasUnavailable}
        />
      </div>
    </section>
  );
}
