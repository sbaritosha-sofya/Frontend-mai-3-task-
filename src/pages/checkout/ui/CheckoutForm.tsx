import type { CheckoutModel } from "../model/useCheckout";
import { RecipientFields } from "./RecipientFields";
import { DeliveryOptions } from "./DeliveryOptions";
import { PaymentOptions } from "./PaymentOptions";

interface CheckoutFormProps {
  checkout: CheckoutModel;
}

export function CheckoutForm({ checkout }: CheckoutFormProps) {
  return (
    <form className="checkout-form" noValidate onSubmit={checkout.submit}>
      <RecipientFields
        form={checkout.form}
        errors={checkout.errors}
        onChange={checkout.update}
      />
      <DeliveryOptions
        delivery={checkout.delivery}
        onDeliveryChange={checkout.setDelivery}
        address={checkout.form.address}
        onAddressChange={checkout.update("address")}
        error={checkout.errors.address}
      />
      <PaymentOptions
        payment={checkout.payment}
        onChange={checkout.setPayment}
      />

      <div className="form-block">
        <h3 className="form-block-title">Комментарий к заказу</h3>
        <div className="field">
          <textarea
            rows={3}
            placeholder="Необязательно"
            value={checkout.form.comment}
            onChange={checkout.update("comment")}
          />
        </div>
      </div>
    </form>
  );
}
