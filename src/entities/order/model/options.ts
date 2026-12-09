export interface DeliveryOption {
  label: string;
  cost: number;
}

export interface PaymentOption {
  label: string;
}

export const DELIVERY: Record<string, DeliveryOption> = {
  pickup: { label: "Самовывоз из магазина", cost: 0 },
  delivery: { label: "Доставка", cost: 300 },
};

export const PAYMENT: Record<string, PaymentOption> = {
  card: { label: "Картой онлайн" },
  cash: { label: "При получении" },
};
