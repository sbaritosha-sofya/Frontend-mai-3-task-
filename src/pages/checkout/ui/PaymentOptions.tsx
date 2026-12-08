import { PAYMENT } from "../../../entities/order";

interface PaymentOptionsProps {
  payment: string;
  onChange: (value: string) => void;
}

export function PaymentOptions({ payment, onChange }: PaymentOptionsProps) {
  return (
    <div className="form-block">
      <h3 className="form-block-title">Оплата</h3>
      <div className="radio-grid radio-grid--inline">
        {Object.entries(PAYMENT).map(([key, option]) => (
          <label className="radio-card" key={key}>
            <input
              type="radio"
              name="payment"
              value={key}
              checked={payment === key}
              onChange={() => onChange(key)}
            />
            <span className="radio-body">
              <span className="radio-title">{option.label}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
