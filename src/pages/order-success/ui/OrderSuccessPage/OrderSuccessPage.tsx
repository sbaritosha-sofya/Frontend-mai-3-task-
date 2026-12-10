import "./OrderSuccessPage.css";
import { Link, useParams } from "react-router-dom";
import { getOrder, isOrderPaid } from "../../../../entities/order";
import { formatPrice } from "../../../../shared/lib/formatPrice";
import { useDocumentTitle } from "../../../../shared/lib/useDocumentTitle";
import { EmptyState } from "../../../../shared/ui/EmptyState/EmptyState";

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ru-RU", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function OrderSuccessPage() {
  const { id } = useParams<{ id: string }>();
  const order = id ? getOrder(id) : null;
  useDocumentTitle(order ? `Заказ № ${order.id}` : "Заказ не найден");

  if (!order) {
    return (
      <section className="page">
        <EmptyState
          title="Заказ не найден"
          description="Возможно, ссылка устарела или такого заказа нет в истории текущего браузера."
        >
          <Link className="btn btn-primary" to="/orders">
            К истории заказов
          </Link>
          <Link className="btn" to="/">
            В каталог
          </Link>
        </EmptyState>
      </section>
    );
  }

  const paid = isOrderPaid(order);

  return (
    <section className="page">
      <div className="order-view">
        <header className="order-view-head">
          <div>
            <p className="eyebrow">Заказ оформлен</p>
            <h1>Заказ № {order.id}</h1>
            <p className="muted order-view-date">{formatDate(order.createdAt)}</p>
          </div>
          <div className="order-card-pills">
            <span className="order-card-status">{order.status}</span>
            <span
              className={"order-card-pay " + (paid ? "is-paid" : "is-unpaid")}
            >
              {paid ? "Оплачен" : "Не оплачен"}
            </span>
          </div>
        </header>

        <div className="order-view-card">
          <ul className="order-view-items">
            {order.items.map((item) => (
              <li className="order-view-item" key={item.bookId}>
                <span className="order-view-item-title">
                  <strong>{item.title}</strong>
                  <span className="muted small">{item.author}</span>
                </span>
                <span className="order-view-item-qty">
                  {item.quantity} &times; {formatPrice(item.unitPrice)}
                </span>
                <span className="order-view-item-sum">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="order-recipient order-view-recipient">
            <div>
              <dt>Имя</dt>
              <dd>{order.customer.name || "—"}</dd>
            </div>
            {order.customer.email ? (
              <div>
                <dt>Email</dt>
                <dd>{order.customer.email}</dd>
              </div>
            ) : null}
            <div>
              <dt>Телефон</dt>
              <dd>{order.customer.phone || "—"}</dd>
            </div>
            {order.customer.city ? (
              <div>
                <dt>Город</dt>
                <dd>{order.customer.city}</dd>
              </div>
            ) : null}
            {order.customer.address ? (
              <div>
                <dt>Адрес</dt>
                <dd>{order.customer.address}</dd>
              </div>
            ) : null}
            {order.customer.comment ? (
              <div>
                <dt>Комментарий</dt>
                <dd>{order.customer.comment}</dd>
              </div>
            ) : null}
          </dl>

          <div className="order-view-delivery">
            <div className="order-view-line">
              <span>Способ получения</span>
              <span>{order.delivery.label}</span>
            </div>
            <div className="order-view-line">
              <span>Оплата</span>
              <span>{order.payment.label}</span>
            </div>
            <div className="order-view-line">
              <span>Товары</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>
            <div className="order-view-line">
              <span>Доставка</span>
              <span>
                {order.deliveryCost === 0
                  ? "Бесплатно"
                  : formatPrice(order.deliveryCost)}
              </span>
            </div>
            <div className="order-view-total">
              <span>К оплате</span>
              <strong>{formatPrice(order.total)}</strong>
            </div>
          </div>
        </div>

        <div className="order-success-actions">
          <Link className="btn btn-primary" to="/">
            Перейти в каталог
          </Link>
          <Link className="btn" to="/orders">
            История заказов
          </Link>
        </div>
      </div>
    </section>
  );
}
