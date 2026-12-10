interface CatalogSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function CatalogSearch({ value, onChange }: CatalogSearchProps) {
  return (
    <label className="catalog-search">
      <svg
        className="catalog-search-icon"
        viewBox="0 0 20 20"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="m13 13 4 4" />
      </svg>
      <input
        type="search"
        className="catalog-search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Поиск по названию или автору"
        aria-label="Поиск по названию и автору"
      />
    </label>
  );
}
