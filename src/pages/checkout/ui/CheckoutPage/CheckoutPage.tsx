import "./CheckoutPage.css";
import { useCheckoutPage } from "../../model/useCheckoutPage";
import { CheckoutForm } from "../CheckoutForm";
import { OrderSummary } from "../OrderSummary";

export function CheckoutPage() {
  const { checkout, submitDisabled, disabledReason } = useCheckoutPage();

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
