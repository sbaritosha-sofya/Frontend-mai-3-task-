import { Cover } from "../../../entities/book";
import type { Book } from "../../../entities/book";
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
  return (
    <div className="cart-item">
      <div className="cart-item-cover">
        <Cover book={book} size="cover--sm" number={number} />
      </div>
      <div className="cart-item-info">
        <h3 className="cart-item-title">{book.title}</h3>
        <p className="cart-item-author muted small">{book.author}</p>
        <span className="cart-item-price">{formatPrice(book.price)}</span>
      </div>
      <div className="qty qty--sm" role="group" aria-label="Количество">
        <button type="button" onClick={onDecrease} aria-label="Меньше">
          &minus;
        </button>
        <span className="qty-value">{qty}</span>
        <button type="button" onClick={onIncrease} aria-label="Больше">
          +
        </button>
      </div>
      <button
        className="cart-item-remove"
        type="button"
        onClick={onRemove}
        aria-label="Удалить"
      >
        &times;
      </button>
    </div>
  );
}
