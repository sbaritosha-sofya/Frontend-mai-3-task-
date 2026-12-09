import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { books } from "../../../entities/book";
import { useCart } from "../../../entities/cart";
import { DELIVERY } from "../../../entities/order";
import { EMPTY_FORM } from "./checkoutTypes";
import type { CheckoutFormState } from "./checkoutTypes";
import { normalizePhone, validateCheckout } from "./validateCheckout";
import { placeOrder } from "./placeOrder";

export function useCheckout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutFormState>(EMPTY_FORM);
  const [delivery, setDelivery] = useState("delivery");
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const items = Object.keys(cart).flatMap((id) => {
    const book = books.find((item) => item.id === id);
    return book ? [{ book, qty: cart[id] }] : [];
  });
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.book.price * item.qty, 0);
  const deliveryCost = DELIVERY[delivery].cost;
  const total = subtotal + deliveryCost;

  const update =
    (field: keyof CheckoutFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };

  function changeDelivery(value: string) {
    setDelivery(value);
    if (value === "pickup") {
      setErrors((prev) => {
        if (!prev.city && !prev.address) return prev;
        const next = { ...prev };
        delete next.city;
        delete next.address;
        return next;
      });
    }
  }

  function submitOrder() {
    if (!items.length) return;
    if (items.some((item) => !item.book.inStock)) return;

    const next = validateCheckout(form, delivery);
    setErrors(next);
    if (Object.keys(next).length) return;

    const phone = normalizePhone(form.phone);
    if (!phone) return;

    const id = placeOrder({
      form: { ...form, phone },
      delivery,
      payment,
      items,
      subtotal,
    });
    clearCart();
    navigate(`/order/${id}`);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitOrder();
  }

  return {
    form,
    update,
    delivery,
    setDelivery: changeDelivery,
    payment,
    setPayment,
    errors,
    submit,
    submitOrder,
    items,
    count,
    subtotal,
    deliveryCost,
    total,
  };
}

export type CheckoutModel = ReturnType<typeof useCheckout>;
