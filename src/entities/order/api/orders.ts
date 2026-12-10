import type { Order, OrderCustomer, OrderItem } from "../model/types";
import { isNumber, isRecord, isString } from "../../../shared/lib/guards";
import { ORDERS_STORAGE_KEY } from "../../../shared/lib/storageKeys";

function isOrderItem(value: unknown): value is OrderItem {
  if (!isRecord(value)) return false;
  return (
    isString(value.bookId) &&
    isString(value.title) &&
    isString(value.author) &&
    isNumber(value.unitPrice) &&
    isNumber(value.quantity)
  );
}

function isCustomer(value: unknown): value is OrderCustomer {
  if (!isRecord(value)) return false;
  return (
    isString(value.name) &&
    isString(value.phone) &&
    isString(value.comment) &&
    (value.email === undefined || isString(value.email)) &&
    (value.city === undefined || isString(value.city)) &&
    (value.address === undefined || isString(value.address))
  );
}

function isDelivery(value: unknown): value is Order["delivery"] {
  if (!isRecord(value)) return false;
  return isString(value.type) && isString(value.label) && isNumber(value.cost);
}

function isPayment(value: unknown): value is Order["payment"] {
  if (!isRecord(value)) return false;
  return isString(value.type) && isString(value.label);
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) return false;
  return (
    isString(value.id) &&
    isString(value.createdAt) &&
    isCustomer(value.customer) &&
    isDelivery(value.delivery) &&
    isPayment(value.payment) &&
    Array.isArray(value.items) &&
    value.items.every(isOrderItem) &&
    isNumber(value.subtotal) &&
    isNumber(value.deliveryCost) &&
    isNumber(value.total) &&
    isString(value.status)
  );
}

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isOrder);
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  try {
    const orders = loadOrders();
    orders.unshift(order);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    return;
  }
}

export function getOrder(id: string): Order | null {
  return loadOrders().find((order) => order.id === id) ?? null;
}
