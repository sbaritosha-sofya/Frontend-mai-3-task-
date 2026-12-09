import type { Book } from "../model/types";
import { isNumber, isRecord, isString } from "../../../shared/lib/guards";
import booksJson from "./books.json";

function isBook(value: unknown): value is Book {
  if (!isRecord(value)) return false;
  return (
    isString(value.id) &&
    isString(value.title) &&
    isString(value.author) &&
    isString(value.genre) &&
    isNumber(value.price) &&
    isNumber(value.year) &&
    isNumber(value.pages) &&
    isString(value.description) &&
    isNumber(value.rating) &&
    typeof value.inStock === "boolean" &&
    (value.oldPrice === undefined || isNumber(value.oldPrice))
  );
}

const rawBooks: unknown = booksJson;

export const books: Book[] = Array.isArray(rawBooks)
  ? rawBooks.filter(isBook)
  : [];
