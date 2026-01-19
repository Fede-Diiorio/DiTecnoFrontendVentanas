import "react-toastify/dist/ReactToastify.css";
import { AppLayout } from "@/app/layouts";
import { BrowserRouter } from "react-router-dom";
import { CartProvider, LocalStorageProvider } from "@/context";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <main>
      <BrowserRouter>
        <LocalStorageProvider>
          <CartProvider>
            <AppLayout />
          </CartProvider>
        </LocalStorageProvider>
      </BrowserRouter>
      <ToastContainer position="bottom-right" />
    </main>
  );
}

export default App;
