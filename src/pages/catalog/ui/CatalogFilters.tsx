import { CATALOG_SORT_OPTIONS } from "../../../entities/book";
import type { CatalogSort } from "../../../entities/book";
import { Select } from "../../../shared/ui/Select/Select";

interface CatalogFiltersProps {
  genres: string[];
  selectedGenres: string[];
  minPrice: string;
  maxPrice: string;
  priceMin: number;
  priceMax: number;
  onlyInStock: boolean;
  sort: CatalogSort;
  hasActiveFilters: boolean;
  onToggleGenre: (genre: string) => void;
  onPriceChange: (field: "minPrice" | "maxPrice", value: string) => void;
  onStockChange: (checked: boolean) => void;
  onSortChange: (value: string) => void;
  onReset: () => void;
}

export function CatalogFilters({
  genres,
  selectedGenres,
  minPrice,
  maxPrice,
  priceMin,
  priceMax,
  onlyInStock,
  sort,
  hasActiveFilters,
  onToggleGenre,
  onPriceChange,
  onStockChange,
  onSortChange,
  onReset,
}: CatalogFiltersProps) {
  return (
    <div className="catalog-filters">
      <div className="filter-head">
        <div className="filter-group filter-genres">
          <span className="filter-label">Жанры</span>
          <div className="genre-chips" role="group" aria-label="Жанры">
            {genres.map((genre) => {
              const active = selectedGenres.includes(genre);
              return (
                <button
                  key={genre}
                  type="button"
                  className={"chip" + (active ? " is-active" : "")}
                  aria-pressed={active}
                  onClick={() => onToggleGenre(genre)}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {hasActiveFilters ? (
          <button
            type="button"
            className="filter-reset-icon"
            onClick={onReset}
            aria-label="Сбросить фильтры"
            title="Сбросить фильтры"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 0 2.6-6.4" />
              <path d="M3 4v4h4" />
            </svg>
          </button>
        ) : null}
      </div>

      <div className="filter-group filter-price">
        <span className="filter-label">Цена, ₽</span>
        <div className="price-range">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            className="price-input"
            value={minPrice}
            onChange={(event) => onPriceChange("minPrice", event.target.value)}
            placeholder={String(priceMin)}
            aria-label="Минимальная цена"
          />
          <span className="price-range-separator">—</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            className="price-input"
            value={maxPrice}
            onChange={(event) => onPriceChange("maxPrice", event.target.value)}
            placeholder={String(priceMax)}
            aria-label="Максимальная цена"
          />
        </div>
      </div>

      <div className="filter-group filter-stock">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(event) => onStockChange(event.target.checked)}
          />
          <span>Только в наличии</span>
        </label>
      </div>

      <div className="filter-group filter-sort">
        <span className="filter-label">Сортировка</span>
        <Select
          value={sort}
          options={CATALOG_SORT_OPTIONS}
          onChange={onSortChange}
          ariaLabel="Сортировка"
        />
      </div>
    </div>
  );
}
