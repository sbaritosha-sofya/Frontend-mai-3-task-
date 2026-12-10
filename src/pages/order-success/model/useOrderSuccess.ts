import { useParams } from "react-router-dom";
import { getOrder, isOrderPaid } from "../../../entities/order";
import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";

export function useOrderSuccess() {
  const { id } = useParams<{ id: string }>();
  const order = id ? getOrder(id) : null;
  useDocumentTitle(order ? `Заказ № ${order.id}` : "Заказ не найден");

  return { order, paid: order ? isOrderPaid(order) : false };
}
