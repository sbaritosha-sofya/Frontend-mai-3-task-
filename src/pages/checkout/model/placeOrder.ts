import type { Book } from "../../../entities/book";
import { createOrder, loadOrders, saveOrder } from "../../../entities/order";
import type { OrderItem } from "../../../entities/order";
import type { CheckoutFormState } from "./checkoutTypes";

interface PlaceOrderInput {
  form: CheckoutFormState;
  delivery: string;
  payment: string;
  items: { book: Book; qty: number }[];
  subtotal: number;
}

export function placeOrder(input: PlaceOrderInput): string {
  const items: OrderItem[] = input.items.map(({ book, qty }) => ({
    bookId: book.id,
    title: book.title,
    author: book.author,
    unitPrice: book.price,
    quantity: qty,
  }));

  const customer = {
    name: input.form.name.trim(),
    email: input.form.email.trim(),
    phone: input.form.phone.trim(),
    comment: input.form.comment.trim(),
    ...(input.delivery !== "pickup"
      ? {
          city: input.form.city.trim(),
          address: input.form.address.trim(),
        }
      : {}),
  };

  const order = createOrder({
    customer,
    deliveryType: input.delivery,
    paymentType: input.payment,
    items,
    subtotal: input.subtotal,
    existingIds: loadOrders().map((existing) => existing.id),
  });

  saveOrder(order);
  return order.id;
}
