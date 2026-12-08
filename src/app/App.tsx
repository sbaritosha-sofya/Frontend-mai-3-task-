import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../entities/cart";
import { Header } from "../widgets/header";
import { Footer } from "../widgets/footer";
import { CatalogPage } from "../pages/catalog";
import { CartPage } from "../pages/cart";
import { NotFoundPage } from "../pages/not-found";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <main id="app" className="container" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
