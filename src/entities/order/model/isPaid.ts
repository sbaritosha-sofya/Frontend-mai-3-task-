import type { Order } from "./types";

export function isOrderPaid(order: Order): boolean {
  return order.payment.type === "card";
}
