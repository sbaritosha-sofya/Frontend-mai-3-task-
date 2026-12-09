import { Link } from "react-router-dom";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface CartSummaryProps {
  count: number;
  fullPrice: number;
  discount: number;
  total: number;
  hasUnavailable: boolean;
}

export function CartSummary({
  count,
  fullPrice,
  discount,
  total,
  hasUnavailable,
}: CartSummaryProps) {
  return (
    <aside className="summary-card">
      <h2 className="summary-title">
        <span className="form-block-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
            <path d="M9 8h6M9 12h6" />
          </svg>
        </span>
        Итого
      </h2>
      <div className="summary-row">
        <span>Товаров</span>
        <span>{count} шт.</span>
      </div>
      <div className="summary-row">
        <span>Сумма без скидки</span>
        <span>{formatPrice(fullPrice)}</span>
      </div>
      <div className="summary-row">
        <span>Скидка</span>
        <span>{discount > 0 ? `−${formatPrice(discount)}` : formatPrice(0)}</span>
      </div>
      <div className="summary-total">
        <span>К оплате</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      {hasUnavailable ? (
        <>
          <button type="button" className="btn btn-primary btn-block" disabled>
            Оформить заказ
          </button>
          <p className="summary-warning">
            Уберите из корзины книги, которых нет в наличии, чтобы оформить
            заказ.
          </p>
        </>
      ) : (
        <Link className="btn btn-primary btn-block" to="/order-creation">
          Оформить заказ
        </Link>
      )}
    </aside>
  );
}
