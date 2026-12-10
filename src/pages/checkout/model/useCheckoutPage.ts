import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";
import { useCheckout } from "./useCheckout";

export function useCheckoutPage() {
  const checkout = useCheckout();
  useDocumentTitle("Оформление заказа");

  const hasUnavailable = checkout.items.some((item) => !item.book.inStock);
  const isEmpty = checkout.items.length === 0;
  const submitDisabled = isEmpty || hasUnavailable;

  const disabledReason = isEmpty
    ? "Корзина пуста — добавьте книги, чтобы оформить заказ."
    : hasUnavailable
      ? "В корзине есть книги, которых нет в наличии. Уберите их, чтобы оформить заказ."
      : undefined;

  return { checkout, submitDisabled, disabledReason };
}
