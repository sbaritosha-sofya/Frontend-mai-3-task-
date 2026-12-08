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
      <div className="summary-row">
        <span>Сумма</span>
        <span>{formatPrice(total)}</span>
      </div>
      <div className="summary-row summary-row--muted">
        <span>Доставка</span>
        <span>рассчитывается при оформлении</span>
      </div>
      <div className="summary-total">
        <span>К оплате</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <button className="btn btn-primary btn-block" type="button">
        Оформить заказ
      </button>
    </aside>
  );
}
