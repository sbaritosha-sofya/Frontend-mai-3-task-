import { HashRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../entities/cart";
import { Header } from "../widgets/header";
import { Footer } from "../widgets/footer";
import { CatalogPage } from "../pages/catalog";
import { CartPage } from "../pages/cart";

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <Header />
        <main id="app" className="container" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <Footer />
      </HashRouter>
    </CartProvider>
  );
}
