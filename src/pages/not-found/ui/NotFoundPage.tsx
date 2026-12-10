import { Link } from "react-router-dom";
import { useDocumentTitle } from "../../../shared/lib/useDocumentTitle";
import { EmptyState } from "../../../shared/ui/EmptyState/EmptyState";

export function NotFoundPage() {
  useDocumentTitle("Страница не найдена");
  return (
    <section className="page">
      <EmptyState
        title="Страница не найдена"
        description="Возможно, ссылка устарела или такой страницы не существует."
      >
        <Link className="btn btn-primary" to="/">
          Перейти в каталог
        </Link>
      </EmptyState>
    </section>
  );
}
