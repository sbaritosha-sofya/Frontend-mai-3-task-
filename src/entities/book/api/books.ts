import type { Book } from "../model/types";
import { isNumber, isRecord, isString } from "../../../shared/lib/guards";
import booksJson from "./books.json";

function isBook(value: unknown): value is Book {
  if (!isRecord(value)) return false;
  return (
    isString(value.id) &&
    isString(value.title) &&
    isString(value.author) &&
    isString(value.description) &&
    isNumber(value.price) &&
    (value.oldPrice === null || isNumber(value.oldPrice)) &&
    Array.isArray(value.genres) &&
    value.genres.every(isString) &&
    isNumber(value.rating) &&
    typeof value.inStock === "boolean" &&
    isNumber(value.pages) &&
    isNumber(value.year) &&
    isString(value.cover)
  );
}

const rawBooks: unknown = booksJson;

export const books: Book[] = Array.isArray(rawBooks)
  ? rawBooks.filter(isBook)
  : [];
