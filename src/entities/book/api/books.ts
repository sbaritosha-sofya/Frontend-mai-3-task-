import type { Book } from "../model/types";
import booksJson from "./books.json";

export const books: Book[] = booksJson as Book[];
