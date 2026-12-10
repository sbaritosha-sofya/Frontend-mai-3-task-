interface CatalogEmptyProps {
  onReset: () => void;
}

export function CatalogEmpty({ onReset }: CatalogEmptyProps) {
  return (
    <div className="catalog-empty">
      <h2>Ничего не найдено</h2>
      <p className="muted">
        Попробуйте изменить запрос или сбросить фильтры — возможно, подходящих
        книг просто нет.
      </p>
      <button type="button" className="btn btn-primary" onClick={onReset}>
        Сбросить фильтры
      </button>
    </div>
  );
}
