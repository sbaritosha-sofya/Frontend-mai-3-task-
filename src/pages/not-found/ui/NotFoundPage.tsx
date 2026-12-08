import { Link } from "react-router-dom";
import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <section className="page">
      <div className="not-found">
        <p className="not-found-code">Упс...</p>
        <h1>Страница не найдена</h1>
        <p className="muted">
          Возможно, ссылка устарела или такой страницы не существует.
        </p>
        <Link className="btn btn-primary" to="/">
          Перейти в каталог
        </Link>
      </div>
    </section>
  );
}
