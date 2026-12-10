import "./CatalogPage.css";
import { BookCard } from "../../../../entities/book";
import { useCatalog } from "../../model/useCatalog";
import { CatalogSearch } from "../CatalogSearch";
import { CatalogFilters } from "../CatalogFilters";
import { CatalogEmpty } from "../CatalogEmpty";

export function CatalogPage() {
  const catalog = useCatalog();

  return (
    <section className="page">
      <div className="catalog-hero">
        <p className="eyebrow">Книжный магазин</p>
        <div className="catalog-hero-row">
          <h1>Каталог книг</h1>
          <CatalogSearch
            value={catalog.search}
            onChange={catalog.changeSearch}
          />
        </div>
      </div>

      <CatalogFilters
        genres={catalog.genres}
        selectedGenres={catalog.selectedGenres}
        minPrice={catalog.minPrice}
        maxPrice={catalog.maxPrice}
        priceMin={catalog.priceMin}
        priceMax={catalog.priceMax}
        onlyInStock={catalog.onlyInStock}
        sort={catalog.sort}
        hasActiveFilters={catalog.hasActiveFilters}
        onToggleGenre={catalog.toggleGenre}
        onPriceChange={catalog.changePrice}
        onStockChange={catalog.changeStock}
        onSortChange={catalog.changeSort}
        onReset={catalog.resetFilters}
      />

      <div className="catalog-result-bar">
        <span className="muted small">
          {catalog.list.length
            ? `Найдено книг: ${catalog.list.length}`
            : "Ничего не найдено"}
        </span>
      </div>

      {catalog.list.length ? (
        <div className="book-grid">
          {catalog.list.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAdd={
                book.inStock ? () => catalog.addToCart(book.id) : undefined
              }
            />
          ))}
        </div>
      ) : (
        <CatalogEmpty onReset={catalog.resetFilters} />
      )}
    </section>
  );
}
