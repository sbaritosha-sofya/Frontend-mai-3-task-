import "./CatalogPage.css";
import { BookCard, books } from "../../../entities/book";
import { useCart } from "../../../entities/cart";

export function CatalogPage() {
  const { addToCart } = useCart();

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
          <BookCard
            key={book.id}
            book={book}
            onAdd={() => addToCart(book.id)}
          />
        ))}
      </div>
    </section>
  );
}
