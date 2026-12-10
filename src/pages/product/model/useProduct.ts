import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { books, getDiscountPercent } from "../../../entities/book";
import { MAX_QTY, useCart } from "../../../entities/cart";
import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";

export function useProduct() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [addedQty, setAddedQty] = useState<number | null>(null);

  useEffect(() => {
    setQty(1);
    setAddedQty(null);
  }, [id]);

  const book = id ? books.find((item) => item.id === id) : undefined;
  useDocumentTitle(book ? book.title : "Товар не найден");

  const discount = book ? getDiscountPercent(book.price, book.oldPrice) : 0;

  const decrease = () => {
    setQty((value) => Math.max(1, value - 1));
    setAddedQty(null);
  };

  const increase = () => {
    setQty((value) => Math.min(MAX_QTY, value + 1));
    setAddedQty(null);
  };

  function handleAdd() {
    if (!book || !book.inStock) return;
    addToCart(book.id, qty);
    setAddedQty(qty);
  }

  return {
    book,
    qty,
    addedQty,
    discount,
    maxQty: MAX_QTY,
    decrease,
    increase,
    handleAdd,
  };
}
