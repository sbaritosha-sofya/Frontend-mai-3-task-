import type { CheckoutFormState } from "./checkoutTypes";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) {
    return "+7" + digits.slice(1);
  }
  if (digits.length === 10) {
    return "+7" + digits;
  }
  return null;
}

export function validateCheckout(
  form: CheckoutFormState,
  delivery: string
): Record<string, string> {
  const errors: Record<string, string> = {};

  const name = form.name.trim();
  if (name.length < 2 || name.length > 60) {
    errors.name = "Имя должно содержать от 2 до 60 символов.";
  }

  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Введите корректный email.";
  }

  if (!normalizePhone(form.phone)) {
    errors.phone = "Введите российский номер телефона.";
  }

  if (delivery !== "pickup") {
    if (form.city.trim().length < 2) {
      errors.city = "Укажите город.";
    }
    if (form.address.trim().length < 5) {
      errors.address = "Укажите адрес доставки.";
    }
  }

  if (form.comment.length > 300) {
    errors.comment = "Комментарий не должен превышать 300 символов.";
  }

  return errors;
}
