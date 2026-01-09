import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider, LocalStorageProvider } from "@/context";
import { ScrollToTop } from "@/utils";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  AboutUs,
  Header,
  Footer,
  Product,
  Door,
  Window,
  CartView,
  Checkout,
  ProductForm,
  ErrorView,
  ErrorForm,
  Hero,
} from "@/components";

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
              <Route path="/" element={<Hero />} />
              <Route path="/producto" element={<Product />} />
              <Route path="/puerta/*" element={<Door />} />
              <Route path="/ventana/*" element={<Window />} />
              <Route path="/cart" element={<CartView />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/nosotros" element={<AboutUs />} />
              <Route path="/form" element={<ProductForm />} />
              <Route path="/reportar" element={<ErrorForm />} />
              <Route path="/error" element={<ErrorView />} />
              <Route path="*" element={<ErrorView />} />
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
