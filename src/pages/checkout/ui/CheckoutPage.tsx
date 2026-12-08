import "./CheckoutPage.css";
import { Link } from "react-router-dom";
import { useCheckout } from "../model/useCheckout";
import { CheckoutForm } from "./CheckoutForm";
import { OrderSummary } from "./OrderSummary";

export function CheckoutPage() {
  const checkout = useCheckout();

  if (!checkout.items.length) {
    return (
      <section className="page">
        <p className="eyebrow">Книжный магазин</p>
        <h1>Оформление заказа</h1>
        <div className="checkout-empty">
          <h2>Корзина пуста</h2>
          <p className="muted">Добавьте книги, чтобы оформить заказ.</p>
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
      <h1>Оформление заказа</h1>
      <div className="checkout-layout">
        <CheckoutForm checkout={checkout} />
        <OrderSummary
          items={checkout.items}
          count={checkout.count}
          subtotal={checkout.subtotal}
          deliveryCost={checkout.deliveryCost}
          total={checkout.total}
          onOrder={checkout.submitOrder}
        />
      </div>
    </section>
  );
}
