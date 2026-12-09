import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductPage.css";
import { books, Cover } from "../../../entities/book";
import { useCart } from "../../../entities/cart";
import { formatPrice } from "../../../shared/lib/formatPrice";

const MAX_QTY = 10;

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [addedQty, setAddedQty] = useState<number | null>(null);

  useEffect(() => {
    setQty(1);
    setAddedQty(null);
  }, [id]);

  const book = id ? books.find((item) => item.id === id) : undefined;

  if (!book) {
    return (
      <section className="page">
        <div className="product-missing">
          <h1>Товар не найден</h1>
          <p className="muted">
            Возможно, ссылка устарела или такой книги нет в каталоге.
          </p>
          <Link className="btn btn-primary" to="/">
            Перейти в каталог
          </Link>
        </div>
      </section>
    );
  }

  const discount = book.oldPrice
    ? Math.round((1 - book.price / book.oldPrice) * 100)
    : 0;

  const decrease = () => {
    setQty((value) => Math.max(1, value - 1));
    setAddedQty(null);
  };
  const increase = () => {
    setQty((value) => Math.min(MAX_QTY, value + 1));
    setAddedQty(null);
  };

  function handleAdd() {
    if (!book?.inStock) return;
    addToCart(book.id, qty);
    setAddedQty(qty);
  }

  return (
    <section className="page product-page">
      <Link className="product-back" to="/">
        <span aria-hidden="true">←</span> В каталог
      </Link>

      <div className="product-layout">
        <div className="product-cover">
          <Cover book={book} />
        </div>

        <div className="product-info">
          <div className="product-tags">
            <span className="product-genre">{book.genre}</span>
            <span className="product-rating">★ {book.rating.toFixed(1)}</span>
          </div>

          <h1 className="product-title">{book.title}</h1>
          <p className="product-author">{book.author}</p>

          <div className="product-price-row">
            <span className="product-price">{formatPrice(book.price)}</span>
            {book.oldPrice ? (
              <>
                <span className="product-old-price">
                  {formatPrice(book.oldPrice)}
                </span>
                <span className="product-discount">-{discount}%</span>
              </>
            ) : null}
          </div>

          <dl className="product-meta">
            <div>
              <dt>Год издания</dt>
              <dd>{book.year}</dd>
            </div>
            <div>
              <dt>Страниц</dt>
              <dd>{book.pages}</dd>
            </div>
            <div>
              <dt>Жанр</dt>
              <dd>{book.genre}</dd>
            </div>
          </dl>

          <p className="product-description">{book.description}</p>

          {book.inStock ? (
            <div className="product-buy">
              <div className="product-qty" role="group" aria-label="Количество">
                <button
                  type="button"
                  onClick={decrease}
                  disabled={qty <= 1}
                  aria-label="Уменьшить количество"
                >
                  &minus;
                </button>
                <span className="product-qty-value" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={increase}
                  disabled={qty >= MAX_QTY}
                  aria-label="Увеличить количество"
                >
                  +
                </button>
              </div>
              <button
                className="btn btn-primary product-add"
                type="button"
                onClick={handleAdd}
              >
                Добавить в корзину
              </button>
            </div>
          ) : (
            <div className="product-unavailable">
              <button
                className="btn btn-primary product-add"
                type="button"
                disabled
              >
                Добавить в корзину
              </button>
              <p className="product-unavailable-note">
                Этой книги сейчас нет в наличии, поэтому добавление в корзину
                недоступно.
              </p>
            </div>
          )}

          {addedQty !== null ? (
            <p className="product-added">
              Добавлено в корзину: {addedQty} шт.{" "}
              <Link to="/cart">Перейти в корзину</Link>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
