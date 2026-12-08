import type { CheckoutFormState } from "./checkoutTypes";

export function validateCheckout(
  form: CheckoutFormState,
  delivery: string
): Record<string, string> {
  const errors: Record<string, string> = {};
  if (form.name.trim().length < 2) errors.name = "Укажите имя.";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Укажите телефон.";
  if (delivery !== "pickup" && form.address.trim().length < 5) {
    errors.address = "Укажите адрес доставки.";
  }
  return errors;
}
