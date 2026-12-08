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
      <h3 className="form-block-title">Данные получателя</h3>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="f-name">Имя <span className="required">*</span></label>
          <input
            id="f-name"
            type="text"
            placeholder="Иван Петров"
            value={form.name}
            onChange={onChange("name")}
            className={errors.name ? "is-invalid" : undefined}
          />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Телефон <span className="required">*</span></label>
          <input
            id="f-phone"
            type="tel"
            placeholder="+7 900 000-00-00"
            value={form.phone}
            onChange={onChange("phone")}
            className={errors.phone ? "is-invalid" : undefined}
          />
        </div>
      </div>
    </div>
  );
}
