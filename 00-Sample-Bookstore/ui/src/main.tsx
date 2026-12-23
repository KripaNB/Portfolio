import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./app-context";
import { Layout, RequireAuth } from "./components";
import { Login } from "./pages/Auth";
import { BookDetail, Catalog } from "./pages/Catalog";
import { CartPage, Checkout, OrderDetail, OrdersPage } from "./pages/Shop";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="login" element={<Login />} />
            <Route element={<RequireAuth />}>
              <Route index element={<Catalog />} />
              <Route path="books/:id" element={<BookDetail />} />
              <Route path="cart" element={<CartPage />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="orders" element={<OrdersPage />} />
              <Route path="orders/:id" element={<OrderDetail />} />
            </Route>
            <Route path="*" element={<p data-testid="not-found">404 – Page not found</p>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>,
);
