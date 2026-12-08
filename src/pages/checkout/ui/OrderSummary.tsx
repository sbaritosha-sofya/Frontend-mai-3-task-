import type { Book } from "../../../entities/book";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface OrderSummaryProps {
  items: { book: Book; qty: number }[];
  count: number;
  subtotal: number;
  deliveryCost: number;
  total: number;
  onOrder: () => void;
}

export function OrderSummary({
  items,
  count,
  subtotal,
  deliveryCost,
  total,
  onOrder,
}: OrderSummaryProps) {
  return (
    <aside className="summary-card">
      <h2>Ваш заказ</h2>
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
      >
        Заказать
      </button>
    </aside>
  );
}
