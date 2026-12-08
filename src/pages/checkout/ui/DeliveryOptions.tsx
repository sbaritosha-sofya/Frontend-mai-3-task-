import type { ChangeEvent } from "react";
import { DELIVERY } from "../../../entities/order";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface DeliveryOptionsProps {
  delivery: string;
  onDeliveryChange: (value: string) => void;
  address: string;
  onAddressChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

export function DeliveryOptions({
  delivery,
  onDeliveryChange,
  address,
  onAddressChange,
  error,
}: DeliveryOptionsProps) {
  return (
    <div className="form-block">
      <h3 className="form-block-title">Доставка</h3>
      <div className="radio-grid">
        {Object.entries(DELIVERY).map(([key, option]) => (
          <label className="radio-card" key={key}>
            <input
              type="radio"
              name="delivery"
              value={key}
              checked={delivery === key}
              onChange={() => onDeliveryChange(key)}
            />
            <span className="radio-body">
              <span className="radio-title">{option.label}</span>
              <span className="radio-note">
                {option.cost === 0 ? "бесплатно" : formatPrice(option.cost)}
              </span>
            </span>
          </label>
        ))}
      </div>
      {delivery !== "pickup" ? (
        <div className="field">
          <label htmlFor="f-address">Адрес доставки <span className="required">*</span></label>
          <input
            id="f-address"
            type="text"
            placeholder="Город, улица, дом, квартира"
            value={address}
            onChange={onAddressChange}
            className={error ? "is-invalid" : undefined}
          />
        </div>
      ) : null}
    </div>
  );
}
