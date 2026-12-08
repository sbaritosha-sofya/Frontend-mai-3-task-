import "./CatalogPage.css";
import { BookCard, books } from "../../../entities/book";

export function CatalogPage() {
  return (
    <section className="page">
      <div className="catalog-hero">
        <div>
          <p className="eyebrow">Книжный магазин</p>
          <h1>Каталог книг</h1>
        </div>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
