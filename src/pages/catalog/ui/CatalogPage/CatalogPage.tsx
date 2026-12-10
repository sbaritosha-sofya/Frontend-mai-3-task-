import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import "./CatalogPage.css";
import {
  BookCard,
  books,
  getGenres,
  parsePrice,
  resolveSort,
  selectBooks,
} from "../../../../entities/book";
import { useCart } from "../../../../entities/cart";
import { useDocumentTitle } from "../../../../shared/lib/useDocumentTitle";
import { CatalogSearch } from "../CatalogSearch";
import { CatalogFilters } from "../CatalogFilters";
import { CatalogEmpty } from "../CatalogEmpty";

const ALL_GENRES = getGenres(books);
const PRICE_MIN = Math.min(...books.map((book) => book.price));
const PRICE_MAX = Math.max(...books.map((book) => book.price));

export function CatalogPage() {
  useDocumentTitle("Каталог книг");
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") ?? "";
  const selectedGenres = searchParams.getAll("genre");
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";
  const onlyInStock = searchParams.get("stock") === "1";
  const sort = resolveSort(searchParams.get("sort"));

  function updateParams(mutate: (params: URLSearchParams) => void) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        mutate(next);
        return next;
      },
      { replace: true }
    );
  }

  function changeSearch(value: string) {
    updateParams((params) => {
      if (value.trim()) params.set("q", value);
      else params.delete("q");
    });
  }

  function toggleGenre(genre: string) {
    updateParams((params) => {
      const current = params.getAll("genre");
      params.delete("genre");
      const next = current.includes(genre)
        ? current.filter((item) => item !== genre)
        : [...current, genre];
      next.forEach((item) => params.append("genre", item));
    });
  }

  function changePrice(field: "minPrice" | "maxPrice", value: string) {
    updateParams((params) => {
      if (value.trim()) params.set(field, value);
      else params.delete(field);
    });
  }

  function changeStock(checked: boolean) {
    updateParams((params) => {
      if (checked) params.set("stock", "1");
      else params.delete("stock");
    });
  }

  function changeSort(value: string) {
    updateParams((params) => {
      if (value === "title") params.delete("sort");
      else params.set("sort", value);
    });
  }

  function resetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const list = useMemo(
    () =>
      selectBooks(
        books,
        {
          search,
          genres: selectedGenres,
          minPrice: parsePrice(minPrice),
          maxPrice: parsePrice(maxPrice),
          onlyInStock,
        },
        sort
      ),
    [search, selectedGenres, minPrice, maxPrice, onlyInStock, sort]
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedGenres.length > 0 ||
    minPrice !== "" ||
    maxPrice !== "" ||
    onlyInStock ||
    sort !== "title";

  return (
    <section className="page">
      <div className="catalog-hero">
        <p className="eyebrow">Книжный магазин</p>
        <div className="catalog-hero-row">
          <h1>Каталог книг</h1>
          <CatalogSearch value={search} onChange={changeSearch} />
        </div>
      </div>

      <CatalogFilters
        genres={ALL_GENRES}
        selectedGenres={selectedGenres}
        minPrice={minPrice}
        maxPrice={maxPrice}
        priceMin={PRICE_MIN}
        priceMax={PRICE_MAX}
        onlyInStock={onlyInStock}
        sort={sort}
        hasActiveFilters={hasActiveFilters}
        onToggleGenre={toggleGenre}
        onPriceChange={changePrice}
        onStockChange={changeStock}
        onSortChange={changeSort}
        onReset={resetFilters}
      />

      <div className="catalog-result-bar">
        <span className="muted small">
          {list.length ? `Найдено книг: ${list.length}` : "Ничего не найдено"}
        </span>
      </div>

      {list.length ? (
        <div className="book-grid">
          {list.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAdd={book.inStock ? () => addToCart(book.id) : undefined}
            />
          ))}
        </div>
      ) : (
        <CatalogEmpty onReset={resetFilters} />
      )}
    </section>
  );
}
