import "./OrdersPage.css";
import { Link } from "react-router-dom";
import { isOrderPaid, loadOrders } from "../../../../entities/order";
import { formatPrice } from "../../../../shared/lib/formatPrice";
import { useDocumentTitle } from "../../../../shared/lib/useDocumentTitle";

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

export function OrdersPage() {
  const orders = loadOrders();
  useDocumentTitle("История заказов");

  if (!orders.length) {
    return (
      <section className="page">
        <p className="eyebrow">Книжный магазин</p>
        <h1>История заказов</h1>
        <div className="orders-empty">
          <h2>Заказов пока нет</h2>
          <p className="muted">Оформите первый заказ — он появится здесь.</p>
          <Link className="btn btn-primary" to="/">
            Перейти в каталог
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <p className="eyebrow">Книжный магазин</p>
      <h1>История заказов</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <Link className="order-card" key={order.id} to={`/order/${order.id}`}>
            <header className="order-card-head">
              <div className="order-card-ident">
                <span className="order-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path
                      d="M3 7.5 12 3l9 4.5-9 4.5Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3 7.5V16l9 4.5 9-4.5V7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path d="M12 12v8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
                <div>
                  <span className="order-card-id">Заказ № {order.id}</span>
                  <span className="order-card-date">{formatDate(order.createdAt)}</span>
                </div>
              </div>
              <div className="order-card-pills">
                <span className="order-card-status">{order.status}</span>
                <span
                  className={
                    "order-card-pay " +
                    (isOrderPaid(order) ? "is-paid" : "is-unpaid")
                  }
                >
                  {isOrderPaid(order) ? "Оплачен" : "Не оплачен"}
                </span>
              </div>
            </header>

            <dl className="order-recipient">
              <div>
                <dt>Имя</dt>
                <dd>{order.customer.name || "—"}</dd>
              </div>
              <div>
                <dt>Телефон</dt>
                <dd>{order.customer.phone || "—"}</dd>
              </div>
              {order.customer.email ? (
                <div>
                  <dt>Email</dt>
                  <dd>{order.customer.email}</dd>
                </div>
              ) : null}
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

            <ul className="mini-items">
              {order.items.map((item) => (
                <li className="mini-item" key={item.bookId}>
                  <span>
                    {item.quantity} &times; {item.title}
                  </span>
                  <span>{formatPrice(item.unitPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="order-delivery-cost">
              <span>Доставка</span>
              <span>
                {order.deliveryCost === 0
                  ? "Бесплатно"
                  : formatPrice(order.deliveryCost)}
              </span>
            </div>

            <div className="order-card-foot">
              <span className="muted small">
                Позиций: {order.items.length} · {order.delivery.label}
              </span>
              <span className="order-card-total">
                Итого: <strong>{formatPrice(order.total)}</strong>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
