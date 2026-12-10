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
        city={checkout.form.city}
        onCityChange={checkout.update("city")}
        address={checkout.form.address}
        onAddressChange={checkout.update("address")}
        errors={checkout.errors}
      />
      <PaymentOptions
        payment={checkout.payment}
        onChange={checkout.setPayment}
      />

      <div className="form-block">
        <h3 className="form-block-title">
          <span className="form-block-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 11.5a7.5 7.5 0 0 1-11 6.7L4.5 19.5l1.3-4.1A7.5 7.5 0 1 1 20 11.5Z" />
            </svg>
          </span>
          Комментарий к заказу
        </h3>
        <div className="field">
          <label htmlFor="f-comment" className="visually-hidden">
            Комментарий к заказу
          </label>
          <textarea
            id="f-comment"
            rows={3}
            maxLength={300}
            placeholder="Необязательно"
            value={checkout.form.comment}
            onChange={checkout.update("comment")}
            className={checkout.errors.comment ? "is-invalid" : undefined}
            aria-invalid={checkout.errors.comment ? true : undefined}
            aria-describedby={
              checkout.errors.comment ? "f-comment-error" : undefined
            }
          />
          {checkout.errors.comment ? (
            <span className="field-error" id="f-comment-error">
              {checkout.errors.comment}
            </span>
          ) : null}
        </div>
      </div>
    </form>
  );
}
