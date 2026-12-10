import { Cover } from "../../../entities/book";
import type { Book } from "../../../entities/book";
import { MAX_QTY } from "../../../entities/cart";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface CartItemProps {
  book: Book;
  qty: number;
  number: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItem({
  book,
  qty,
  number,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  const canIncrease = book.inStock && qty < MAX_QTY;

  return (
    <div className={"cart-item" + (book.inStock ? "" : " is-out")}>
      <div className="cart-item-cover">
        <Cover book={book} size="cover--sm" number={number} />
      </div>
      <div className="cart-item-info">
        <h3 className="cart-item-title">{book.title}</h3>
        <p className="cart-item-author muted small">{book.author}</p>
        <span className="cart-item-unit">{formatPrice(book.price)} / шт.</span>
        {book.inStock ? null : (
          <span className="cart-item-out">Нет в наличии</span>
        )}
      </div>
      <div className="qty" role="group" aria-label="Количество">
        <button
          type="button"
          onClick={onDecrease}
          disabled={qty <= 1}
          aria-label="Уменьшить количество"
          title="Уменьшить количество"
        >
          &minus;
        </button>
        <span className="qty-value">{qty}</span>
        <button
          type="button"
          onClick={onIncrease}
          disabled={!canIncrease}
          aria-label="Увеличить количество"
          title="Увеличить количество"
        >
          +
        </button>
      </div>
      <div className="cart-item-sum">{formatPrice(book.price * qty)}</div>
      <button
        className="cart-item-remove"
        type="button"
        onClick={onRemove}
        aria-label="Удалить"
        title="Удалить"
      >
        &times;
      </button>
    </div>
  );
}
