import type { Book } from "./types";

export type CatalogSort =
  | "title"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "year-desc";

export interface CatalogSortOption {
  value: CatalogSort;
  label: string;
}

export const CATALOG_SORT_OPTIONS: CatalogSortOption[] = [
  { value: "title", label: "По названию" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "rating-desc", label: "По рейтингу" },
  { value: "year-desc", label: "По году" },
];

export interface CatalogFilters {
  search: string;
  genres: string[];
  minPrice: number | null;
  maxPrice: number | null;
  onlyInStock: boolean;
}

const SORTERS: Record<CatalogSort, (a: Book, b: Book) => number> = {
  title: (a, b) => a.title.localeCompare(b.title, "ru"),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "rating-desc": (a, b) => b.rating - a.rating,
  "year-desc": (a, b) => b.year - a.year,
};

export function resolveSort(value: string | null): CatalogSort {
  const found = CATALOG_SORT_OPTIONS.find((option) => option.value === value);
  return found ? found.value : "title";
}

export function parsePrice(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getGenres(books: Book[]): string[] {
  return Array.from(new Set(books.flatMap((book) => book.genres))).sort((a, b) =>
    a.localeCompare(b, "ru")
  );
}

export function filterBooks(books: Book[], filters: CatalogFilters): Book[] {
  const term = filters.search.trim().toLowerCase();

  return books.filter((book) => {
    if (
      term &&
      !book.title.toLowerCase().includes(term) &&
      !book.author.toLowerCase().includes(term)
    ) {
      return false;
    }
    if (
      filters.genres.length &&
      !filters.genres.some((genre) => book.genres.includes(genre))
    ) {
      return false;
    }
    if (filters.onlyInStock && !book.inStock) return false;
    if (filters.minPrice !== null && book.price < filters.minPrice) return false;
    if (filters.maxPrice !== null && book.price > filters.maxPrice) return false;
    return true;
  });
}

export function sortBooks(books: Book[], sort: CatalogSort): Book[] {
  return [...books].sort(SORTERS[sort] ?? SORTERS.title);
}

export function selectBooks(
  books: Book[],
  filters: CatalogFilters,
  sort: CatalogSort
): Book[] {
  return sortBooks(filterBooks(books, filters), sort);
}
