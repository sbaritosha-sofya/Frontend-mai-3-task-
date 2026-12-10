import { isOrderPaid, loadOrders } from "../../../entities/order";
import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";

export function useOrders() {
  const orders = loadOrders().map((order) => ({
    order,
    paid: isOrderPaid(order),
  }));
  useDocumentTitle("История заказов");

  return { orders, isEmpty: orders.length === 0 };
}
