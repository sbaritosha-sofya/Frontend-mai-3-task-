import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../entities/cart";
import { Header } from "../widgets/header";
import { Footer } from "../widgets/footer";
import { CatalogPage } from "../pages/catalog";
import { ProductPage } from "../pages/product";
import { CartPage } from "../pages/cart";
import { CheckoutPage } from "../pages/checkout";
import { OrderSuccessPage } from "../pages/order-success";
import { OrdersPage } from "../pages/orders";
import { NotFoundPage } from "../pages/not-found";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <main id="app" className="container" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/order-creation" element={<CheckoutPage />} />
            <Route path="/order/:id" element={<OrderSuccessPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
