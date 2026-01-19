import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider, LocalStorageProvider } from "@/context";
import { ScrollToTop } from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Header, Footer } from "@/components";
import { CartPage, CheckoutPage, ErrorPage, HeroPage } from "@/pages";
import { DoorRoutes, ProductRoutes, WindowRoutes } from "@/routes";

function App() {
  console.log("Proyecto cargado");

  return (
    <main>
      <BrowserRouter>
        <LocalStorageProvider>
          <CartProvider>
            <ScrollToTop />
            <Header />
            <Routes>
              <Route path="/" element={<HeroPage />} />
              <Route path="/producto/*" element={<ProductRoutes />} />
              <Route path="/puerta/*" element={<DoorRoutes />} />
              <Route path="/ventana/*" element={<WindowRoutes />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/error" element={<ErrorPage />} />
              <Route path="*" element={<ErrorPage />} />
            </Routes>
            <Footer />
          </CartProvider>
        </LocalStorageProvider>
      </BrowserRouter>
      <ToastContainer position="bottom-right" />
    </main>
  );
}

export default App;
