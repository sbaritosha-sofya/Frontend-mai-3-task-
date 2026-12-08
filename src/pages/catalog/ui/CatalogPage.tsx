import { useMemo, useState } from "react";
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
  { value: "year-desc", label: "Сначала новые" },
  { value: "year-asc", label: "Сначала старые" },
];

const AVAILABILITY = [
  { value: "all", label: "Все книги" },
  { value: "inStock", label: "Только в наличии" },
];

export function CatalogPage() {
  const { addToCart } = useCart();
  const [genre, setGenre] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sort, setSort] = useState("title");

  const genreOptions = useMemo(
    () => [
      { value: "all", label: "Все жанры" },
      ...Array.from(new Set(books.map((book) => book.genre))).map((item) => ({
        value: item,
        label: item,
      })),
    ],
    []
  );

  const list = useMemo(() => {
    const filtered = books.filter(
      (book) =>
        (genre === "all" || book.genre === genre) &&
        (availability === "all" || book.inStock)
    );
    const sorters: Record<string, (a: Book, b: Book) => number> = {
      title: (a, b) => a.title.localeCompare(b.title, "ru"),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "rating-desc": (a, b) => b.rating - a.rating,
      "year-desc": (a, b) => b.year - a.year,
      "year-asc": (a, b) => a.year - b.year,
    };
    return filtered.sort(sorters[sort] || sorters.title);
  }, [genre, availability, sort]);

  return (
    <section className="page">
      <div className="catalog-hero">
        <p className="eyebrow">Книжный магазин</p>
        <div className="catalog-hero-row">
          <h1>Каталог книг</h1>

          <div className="catalog-toolbar">
          <Select
            value={genre}
            options={genreOptions}
            onChange={setGenre}
            ariaLabel="Жанр"
          />
          <Select
            value={availability}
            options={AVAILABILITY}
            onChange={setAvailability}
            ariaLabel="Наличие"
          />
          <Select
            value={sort}
            options={SORTS}
            onChange={setSort}
            ariaLabel="Сортировка"
          />
          </div>
        </div>
      </div>

      <div className="book-grid">
        {list.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAdd={book.inStock ? () => addToCart(book.id) : undefined}
          />
        ))}
      </div>
    </section>
  );
}
