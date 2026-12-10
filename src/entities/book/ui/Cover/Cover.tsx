import type { CSSProperties } from "react";
import type { Book } from "../../model/types";
import "./Cover.css";

interface CoverProps {
  book: Book;
  size?: string;
  number?: number;
}

const ACCENT = "#e3c28f";

type CoverStyle = CSSProperties & {
  "--c1": string;
  "--c2": string;
  "--accent": string;
};

function isImageSource(value: string): boolean {
  return (
    value.startsWith("/") ||
    value.startsWith("http") ||
    /\.(png|jpe?g|webp|svg|gif)$/i.test(value)
  );
}

function darken(hex: string, amount: number): string {
  const raw = hex.replace("#", "");
  if (raw.length !== 6) return hex;
  const num = Number.parseInt(raw, 16);
  if (Number.isNaN(num)) return hex;
  const clamp = (channel: number) => Math.max(0, Math.min(255, channel));
  const r = clamp(((num >> 16) & 255) - amount);
  const g = clamp(((num >> 8) & 255) - amount);
  const b = clamp((num & 255) - amount);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function Cover({ book, size, number }: CoverProps) {
  const className = "cover" + (size ? " " + size : "");

  if (isImageSource(book.cover)) {
    return (
      <div className={className + " cover--image"}>
        <img
          className="cover-image"
          src={book.cover}
          alt={`Обложка книги «${book.title}»`}
        />
      </div>
    );
  }

  const style: CoverStyle = {
    "--c1": darken(book.cover, 45),
    "--c2": book.cover,
    "--accent": ACCENT,
  };

  return (
    <div className={className} style={style}>
      <span className="cover-spine" aria-hidden="true" />
      <span className="cover-face">
        <span className="cover-top">
          {!number && book.genres[0] ? (
            <span className="cover-genre">{book.genres[0]}</span>
          ) : null}
          {number ? <span className="cover-number">{number}</span> : null}
        </span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </span>
    </div>
  );
}
