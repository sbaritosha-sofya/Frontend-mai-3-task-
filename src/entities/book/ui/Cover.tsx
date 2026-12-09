import type { CSSProperties } from "react";
import type { Book } from "../model/types";
import "./Cover.css";

interface CoverProps {
  book: Book;
  size?: string;
  number?: number;
}

const BROWN = {
  from: "#3f2a1a",
  to: "#6f4a2c",
  accent: "#e3c28f",
};

type CoverStyle = CSSProperties & {
  "--c1": string;
  "--c2": string;
  "--accent": string;
};

export function Cover({ book, size, number }: CoverProps) {
  const className = "cover" + (size ? " " + size : "");
  const style: CoverStyle = {
    "--c1": BROWN.from,
    "--c2": BROWN.to,
    "--accent": BROWN.accent,
  };

  return (
    <div className={className} style={style}>
      <span className="cover-spine" aria-hidden="true" />
      <span className="cover-face">
        <span className="cover-top">
          {!number && book.genre ? (
            <span className="cover-genre">{book.genre}</span>
          ) : null}
          {number ? <span className="cover-number">{number}</span> : null}
        </span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </span>
    </div>
  );
}
