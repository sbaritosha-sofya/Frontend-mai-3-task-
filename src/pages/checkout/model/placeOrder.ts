import type { Book } from "../../../entities/book";
import { createOrder, saveOrder } from "../../../entities/order";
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
    price: book.price,
    qty,
  }));

  const order = createOrder({
    customer: {
      name: input.form.name.trim(),
      phone: input.form.phone.trim(),
      address: input.form.address.trim(),
      comment: input.form.comment.trim(),
    },
    deliveryType: input.delivery,
    paymentType: input.payment,
    items,
    subtotal: input.subtotal,
  });

  saveOrder(order);
  return order.id;
}
