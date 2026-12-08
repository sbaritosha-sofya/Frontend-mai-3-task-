import { Link } from "react-router-dom";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface CartSummaryProps {
  count: number;
  total: number;
}

export function CartSummary({ count, total }: CartSummaryProps) {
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
      <div className="summary-total">
        <span>К оплате</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <Link className="btn btn-primary btn-block" to="/order-creation">
        Оформить заказ
      </Link>
    </aside>
  );
}
