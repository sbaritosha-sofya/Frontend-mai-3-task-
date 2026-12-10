import type { CartLine } from "./types";

export interface CartTotals {
  count: number;
  subtotal: number;
  fullPrice: number;
  discount: number;
}

export function computeCartTotals(lines: CartLine[]): CartTotals {
  let count = 0;
  let subtotal = 0;
  let fullPrice = 0;

  for (const { book, qty } of lines) {
    count += qty;
    subtotal += book.price * qty;
    fullPrice += (book.oldPrice ?? book.price) * qty;
  }

  return { count, subtotal, fullPrice, discount: fullPrice - subtotal };
}

export function sumQuantity(cart: Record<string, number>): number {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}
