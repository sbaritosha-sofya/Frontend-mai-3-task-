import { PAYMENT } from "../../../entities/order";

interface PaymentOptionsProps {
  payment: string;
  onChange: (value: string) => void;
}

export function PaymentOptions({ payment, onChange }: PaymentOptionsProps) {
  return (
    <div className="form-block">
      <h3 className="form-block-title">
        <span className="form-block-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
            <path d="M2.5 10h19" />
            <path d="M6 14.5h3" />
          </svg>
        </span>
        Оплата
      </h3>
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
