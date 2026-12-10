import type { Book } from "../../book/model/types";

export interface CartLine {
  book: Book;
  qty: number;
}

export type PersistedCart = { productId: string; quantity: number }[];
