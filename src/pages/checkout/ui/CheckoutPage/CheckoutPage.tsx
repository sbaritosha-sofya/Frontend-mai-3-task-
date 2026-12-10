import "./CheckoutPage.css";
import { useCheckout } from "../../model/useCheckout";
import { useDocumentTitle } from "../../../../shared/lib/useDocumentTitle";
import { CheckoutForm } from "../CheckoutForm";
import { OrderSummary } from "../OrderSummary";

export function CheckoutPage() {
  const checkout = useCheckout();
  useDocumentTitle("Оформление заказа");
  const hasUnavailable = checkout.items.some((item) => !item.book.inStock);
  const isEmpty = checkout.items.length === 0;
  const submitDisabled = isEmpty || hasUnavailable;

  const disabledReason = isEmpty
    ? "Корзина пуста — добавьте книги, чтобы оформить заказ."
    : hasUnavailable
      ? "В корзине есть книги, которых нет в наличии. Уберите их, чтобы оформить заказ."
      : undefined;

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
          submitDisabled={submitDisabled}
          disabledReason={disabledReason}
        />
      </div>
    </section>
  );
}
