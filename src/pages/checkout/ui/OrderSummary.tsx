import type { Book } from "../../../entities/book";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface OrderSummaryProps {
  items: { book: Book; qty: number }[];
  count: number;
  subtotal: number;
  deliveryCost: number;
  total: number;
  onOrder: () => void;
  submitDisabled: boolean;
  disabledReason?: string;
}

export function OrderSummary({
  items,
  count,
  subtotal,
  deliveryCost,
  total,
  onOrder,
  submitDisabled,
  disabledReason,
}: OrderSummaryProps) {
  return (
    <aside className="summary-card">
      <h2 className="summary-title">
        <span className="form-block-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8.5h12L19 20H5L6 8.5Z" />
            <path d="M9 8.5a3 3 0 0 1 6 0" />
          </svg>
        </span>
        Ваш заказ
      </h2>
      <ul className="mini-items">
        {items.map(({ book, qty }) => (
          <li className="mini-item" key={book.id}>
            <span>
              {qty} &times; {book.title}
            </span>
            <span>{formatPrice(book.price * qty)}</span>
          </li>
        ))}
      </ul>
      <div className="summary-row">
        <span>Товары ({count} шт.)</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Доставка</span>
        <span>{deliveryCost === 0 ? "Бесплатно" : formatPrice(deliveryCost)}</span>
      </div>
      <div className="summary-total">
        <span>К оплате</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <button
        type="button"
        className="btn btn-primary btn-block"
        onClick={onOrder}
        disabled={submitDisabled}
      >
        Заказать
      </button>
      {disabledReason ? <p className="summary-note">{disabledReason}</p> : null}
    </aside>
  );
}
