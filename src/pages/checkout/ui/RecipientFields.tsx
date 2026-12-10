import type { ChangeEvent } from "react";
import type { CheckoutFormState } from "../model/checkoutTypes";

interface RecipientFieldsProps {
  form: CheckoutFormState;
  errors: Record<string, string>;
  onChange: (
    field: keyof CheckoutFormState
  ) => (event: ChangeEvent<HTMLInputElement>) => void;
}

export function RecipientFields({ form, errors, onChange }: RecipientFieldsProps) {
  return (
    <div className="form-block">
      <h3 className="form-block-title">
        <span className="form-block-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" />
          </svg>
        </span>
        Данные получателя
      </h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="f-name">Имя <span className="required">*</span></label>
          <input
            id="f-name"
            type="text"
            placeholder="Иван Петров"
            value={form.name}
            onChange={onChange("name")}
            maxLength={60}
            autoComplete="name"
            className={errors.name ? "is-invalid" : undefined}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "f-name-error" : undefined}
          />
          {errors.name ? (
            <span className="field-error" id="f-name-error">
              {errors.name}
            </span>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="f-email">Email <span className="required">*</span></label>
          <input
            id="f-email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={onChange("email")}
            autoComplete="email"
            className={errors.email ? "is-invalid" : undefined}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "f-email-error" : undefined}
          />
          {errors.email ? (
            <span className="field-error" id="f-email-error">
              {errors.email}
            </span>
          ) : null}
        </div>
        <div className="field field--full">
          <label htmlFor="f-phone">Телефон <span className="required">*</span></label>
          <input
            id="f-phone"
            type="tel"
            placeholder="+7 900 000-00-00"
            value={form.phone}
            onChange={onChange("phone")}
            autoComplete="tel"
            className={errors.phone ? "is-invalid" : undefined}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "f-phone-error" : undefined}
          />
          {errors.phone ? (
            <span className="field-error" id="f-phone-error">
              {errors.phone}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
