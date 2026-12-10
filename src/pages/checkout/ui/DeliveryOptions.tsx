import type { ChangeEvent } from "react";
import { DELIVERY } from "../../../entities/order";
import { formatPrice } from "../../../shared/lib/formatPrice";

interface DeliveryOptionsProps {
  delivery: string;
  onDeliveryChange: (value: string) => void;
  city: string;
  onCityChange: (event: ChangeEvent<HTMLInputElement>) => void;
  address: string;
  onAddressChange: (event: ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
}

export function DeliveryOptions({
  delivery,
  onDeliveryChange,
  city,
  onCityChange,
  address,
  onAddressChange,
  errors,
}: DeliveryOptionsProps) {
  return (
    <div className="form-block">
      <h3 className="form-block-title">
        <span className="form-block-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="6" width="11" height="8.5" rx="1" />
            <path d="M13.5 9.5H18l3 3v2h-7.5" />
            <circle cx="6.5" cy="17.5" r="1.7" />
            <circle cx="17" cy="17.5" r="1.7" />
          </svg>
        </span>
        Способ получения
      </h3>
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
        <div className="form-grid delivery-address">
          <div className="field">
            <label htmlFor="f-city">Город <span className="required">*</span></label>
            <input
              id="f-city"
              type="text"
              placeholder="Москва"
              value={city}
              onChange={onCityChange}
              autoComplete="address-level2"
              className={errors.city ? "is-invalid" : undefined}
              aria-invalid={errors.city ? true : undefined}
              aria-describedby={errors.city ? "f-city-error" : undefined}
            />
            {errors.city ? (
              <span className="field-error" id="f-city-error">
                {errors.city}
              </span>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="f-address">Адрес <span className="required">*</span></label>
            <input
              id="f-address"
              type="text"
              placeholder="Улица, дом, квартира"
              value={address}
              onChange={onAddressChange}
              autoComplete="street-address"
              className={errors.address ? "is-invalid" : undefined}
              aria-invalid={errors.address ? true : undefined}
              aria-describedby={errors.address ? "f-address-error" : undefined}
            />
            {errors.address ? (
              <span className="field-error" id="f-address-error">
                {errors.address}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
