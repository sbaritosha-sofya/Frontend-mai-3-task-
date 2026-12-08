import { Header } from "../widgets/header";
import { Footer } from "../widgets/footer";
import { CatalogPage } from "../pages/catalog";

export default function App() {
  return (
    <>
      <Header />
      <main id="app" className="container" tabIndex={-1}>
        <CatalogPage />
      </main>
      <Footer />
    </>
  );
}
