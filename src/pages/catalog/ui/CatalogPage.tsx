import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import "./CatalogPage.css";
import { BookCard, books } from "../../../entities/book";
import type { Book } from "../../../entities/book";
import { useCart } from "../../../entities/cart";
import { Select } from "../../../shared/ui/Select";

const SORTS = [
  { value: "title", label: "По названию" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "rating-desc", label: "По рейтингу" },
  { value: "year-desc", label: "По году" },
];

const SORTERS: Record<string, (a: Book, b: Book) => number> = {
  title: (a, b) => a.title.localeCompare(b.title, "ru"),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "rating-desc": (a, b) => b.rating - a.rating,
  "year-desc": (a, b) => b.year - a.year,
};

const GENRES = Array.from(new Set(books.map((book) => book.genre))).sort(
  (a, b) => a.localeCompare(b, "ru")
);

const PRICE_MIN = Math.min(...books.map((book) => book.price));
const PRICE_MAX = Math.max(...books.map((book) => book.price));

export function CatalogPage() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const selectedGenres = searchParams.getAll("genre");
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";
  const onlyInStock = searchParams.get("stock") === "1";
  const sort =
    SORTS.find((option) => option.value === searchParams.get("sort"))?.value ??
    "title";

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

  function handleSearch(value: string) {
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

  function handlePrice(field: "minPrice" | "maxPrice", value: string) {
    updateParams((params) => {
      if (value.trim()) params.set(field, value);
      else params.delete(field);
    });
  }

  function handleStock(checked: boolean) {
    updateParams((params) => {
      if (checked) params.set("stock", "1");
      else params.delete("stock");
    });
  }

  function handleSort(value: string) {
    updateParams((params) => {
      if (value === "title") params.delete("sort");
      else params.set("sort", value);
    });
  }

  function resetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const min = minPrice.trim() === "" ? -Infinity : Number(minPrice);
    const max = maxPrice.trim() === "" ? Infinity : Number(maxPrice);
    const lower = Number.isFinite(min) ? min : -Infinity;
    const upper = Number.isFinite(max) ? max : Infinity;

    return books
      .filter((book) => {
        const matchesSearch =
          !term ||
          book.title.toLowerCase().includes(term) ||
          book.author.toLowerCase().includes(term);
        const matchesGenre =
          selectedGenres.length === 0 || selectedGenres.includes(book.genre);
        const matchesStock = !onlyInStock || book.inStock;
        const matchesPrice = book.price >= lower && book.price <= upper;
        return matchesSearch && matchesGenre && matchesStock && matchesPrice;
      })
      .sort(SORTERS[sort] ?? SORTERS.title);
  }, [q, selectedGenres, minPrice, maxPrice, onlyInStock, sort]);

  const hasActiveFilters =
    q.trim() !== "" ||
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
          <label className="catalog-search">
            <svg
              className="catalog-search-icon"
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4 4" />
            </svg>
            <input
              type="search"
              className="catalog-search-input"
              value={q}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Поиск по названию или автору"
              aria-label="Поиск по названию и автору"
            />
          </label>
        </div>
      </div>

      <div className="catalog-filters">
        <div className="filter-head">
          <div className="filter-group filter-genres">
            <span className="filter-label">Жанры</span>
            <div className="genre-chips" role="group" aria-label="Жанры">
              {GENRES.map((genre) => {
                const active = selectedGenres.includes(genre);
                return (
                  <button
                    key={genre}
                    type="button"
                    className={"chip" + (active ? " is-active" : "")}
                    aria-pressed={active}
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              className="filter-reset-icon"
              onClick={resetFilters}
              aria-label="Сбросить фильтры"
              title="Сбросить фильтры"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 2.6-6.4" />
                <path d="M3 4v4h4" />
              </svg>
            </button>
          ) : null}
        </div>

        <div className="filter-group filter-price">
          <span className="filter-label">Цена, ₽</span>
          <div className="price-range">
            <input
              type="number"
              inputMode="numeric"
              min={0}
              className="price-input"
              value={minPrice}
              onChange={(event) => handlePrice("minPrice", event.target.value)}
              placeholder={String(PRICE_MIN)}
              aria-label="Минимальная цена"
            />
            <span className="price-range-separator">—</span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              className="price-input"
              value={maxPrice}
              onChange={(event) => handlePrice("maxPrice", event.target.value)}
              placeholder={String(PRICE_MAX)}
              aria-label="Максимальная цена"
            />
          </div>
        </div>

        <div className="filter-group filter-stock">
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(event) => handleStock(event.target.checked)}
            />
            <span>Только в наличии</span>
          </label>
        </div>

        <div className="filter-group filter-sort">
          <span className="filter-label">Сортировка</span>
          <Select
            value={sort}
            options={SORTS}
            onChange={handleSort}
            ariaLabel="Сортировка"
          />
        </div>
      </div>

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
        <div className="catalog-empty">
          <h2>Ничего не найдено</h2>
          <p className="muted">
            Попробуйте изменить запрос или сбросить фильтры — возможно,
            подходящих книг просто нет.
          </p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </section>
  );
}
