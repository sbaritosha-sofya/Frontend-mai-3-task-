import { Link } from "react-router-dom";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface CartSummaryProps {
  count: number;
  total: number;
}

export function CartSummary({ count, total }: CartSummaryProps) {
  return (
    <aside className="summary-card">
      <h2>Итого</h2>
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
