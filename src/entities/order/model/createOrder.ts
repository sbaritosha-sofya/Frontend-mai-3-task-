import { makeOrderId } from "./makeOrderId";
import { DELIVERY, PAYMENT } from "./options";
import type { Order, OrderCustomer, OrderItem } from "./types";

interface CreateOrderInput {
  customer: OrderCustomer;
  deliveryType: string;
  paymentType: string;
  items: OrderItem[];
  subtotal: number;
  existingIds?: readonly string[];
}

export function createOrder(input: CreateOrderInput): Order {
  const delivery = DELIVERY[input.deliveryType];
  const payment = PAYMENT[input.paymentType];

  return {
    id: makeOrderId(input.existingIds ?? []),
    createdAt: new Date().toISOString(),
    customer: input.customer,
    delivery: {
      type: input.deliveryType,
      label: delivery.label,
      cost: delivery.cost,
    },
    payment: { type: input.paymentType, label: payment.label },
    items: input.items,
    subtotal: input.subtotal,
    deliveryCost: delivery.cost,
    total: input.subtotal + delivery.cost,
    status: "Оформлен",
  };
}
