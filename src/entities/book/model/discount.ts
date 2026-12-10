export function getDiscountPercent(
  price: number,
  oldPrice?: number | null
): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round((1 - price / oldPrice) * 100);
}
