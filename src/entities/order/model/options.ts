export interface DeliveryOption {
  label: string;
  cost: number;
}

export interface PaymentOption {
  label: string;
}

export const DELIVERY: Record<string, DeliveryOption> = {
  courier: { label: "Курьером по городу", cost: 300 },
  pickup: { label: "Самовывоз из магазина", cost: 0 },
  post: { label: "Почтой России", cost: 200 },
};

export const PAYMENT: Record<string, PaymentOption> = {
  card: { label: "Картой онлайн" },
  cash: { label: "При получении" },
};
