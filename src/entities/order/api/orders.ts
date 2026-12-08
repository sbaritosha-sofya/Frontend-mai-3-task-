import type { Order } from "../model/types";

const STORAGE_KEY = "literatoria.orders.v1";

export function loadOrders(): Order[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  try {
    const orders = loadOrders();
    orders.unshift(order);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    return;
  }
}

export function getOrder(id: string): Order | null {
  return loadOrders().find((order) => order.id === id) ?? null;
}

export function makeOrderId(): string {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `LT-${time}${rand}`;
}
