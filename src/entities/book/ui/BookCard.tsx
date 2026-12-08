import type { Book } from "../model/types";
import { formatPrice } from "../../../shared/lib/formatPrice";
import { Cover } from "./Cover";
import "./BookCard.css";

interface BookCardProps {
  book: Book;
  onAdd?: () => void;
}

export function BookCard({ book, onAdd }: BookCardProps) {
  return (
    <article className="book-card">
      <div className="book-card-cover">
        <Cover book={book} />
      </div>
      <div className="book-card-body">
        <span className="book-genre">{book.genre}</span>
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">{book.author}</p>
        <div className="book-card-foot">
          <span className="price">{formatPrice(book.price)}</span>
          <button className="btn btn-add" type="button" onClick={onAdd}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
