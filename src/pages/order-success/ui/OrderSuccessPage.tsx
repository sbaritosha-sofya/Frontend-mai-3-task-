import "./OrderSuccessPage.css";
import { Link, useParams } from "react-router-dom";
import { getOrder } from "../../../entities/order";

export function OrderSuccessPage() {
  const { id } = useParams<{ id: string }>();
  const order = id ? getOrder(id) : null;

  if (!order) {
    return (
      <section className="page">
        <div className="order-success">
          <h1>Заказ не найден</h1>
          <p className="muted">Возможно, ссылка устарела.</p>
          <Link className="btn btn-primary" to="/">
            В каталог
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="order-success">
        <h1>Заказ оформлен</h1>
        <div className="order-success-meta">
          <p className="muted">
            Номер заказа: <strong>{order.id}</strong>
          </p>
          <p className="muted">
            Статус заказа: <strong>{order.status}</strong>
          </p>
        </div>
        <div className="order-success-actions">
          <Link className="btn btn-primary" to="/">
            В каталог
          </Link>
          <span className="btn btn-static">История заказов</span>
        </div>
      </div>
    </section>
  );
}
