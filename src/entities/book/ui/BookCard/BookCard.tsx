import "./BookCard.css";
import { Link } from "react-router-dom";
import { Cover } from "../Cover/Cover";
import { getDiscountPercent } from "../../model/discount";
import { formatPrice } from "../../../../shared/lib/formatPrice";
import type { Book } from "../../model/types";

interface BookCardProps {
  book: Book;
  onAdd?: () => void;
}

export function BookCard({ book, onAdd }: BookCardProps) {
  const discount = getDiscountPercent(book.price, book.oldPrice);

  return (
    <article className={"book-card" + (book.inStock ? "" : " is-out")}>
      <div className="book-card-cover">
        <Link
          className="book-card-cover-link"
          to={`/product/${book.id}`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Cover book={book} />
        </Link>
      </div>
      <div className="book-card-body">
        <div className="book-card-top">
          <span className="book-genre">{book.genres.join(", ")}</span>
          <span className="book-rating">★ {book.rating.toFixed(1)}</span>
        </div>
        <h3 className="book-card-title">
          <Link to={`/product/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="book-card-author">{book.author}</p>
        <div className="book-card-foot">
          <div className="price-group">
            <div className="price-main">
              <span className="price">{formatPrice(book.price)}</span>
              {discount > 0 ? (
                <span className="price-discount">-{discount}%</span>
              ) : null}
            </div>
            {book.oldPrice ? (
              <span className="price-old">{formatPrice(book.oldPrice)}</span>
            ) : null}
          </div>
          {book.inStock ? (
            <button
              className="btn-add-icon"
              type="button"
              onClick={onAdd}
              aria-label="Добавить в корзину"
              title="Добавить в корзину"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8.5 9a3.5 3.5 0 0 1 7 0" />
                <path d="M4.5 9h15l-1.6 9.6a2 2 0 0 1-2 1.4H8.1a2 2 0 0 1-2-1.4L4.5 9Z" />
                <path d="M9.5 12.5v4.5M14.5 12.5v4.5" />
              </svg>
            </button>
          ) : (
            <span className="out-of-stock">Нет в наличии</span>
          )}
        </div>
      </div>
    </article>
  );
}
