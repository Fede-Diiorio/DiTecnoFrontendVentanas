import { Route, Routes, useLocation } from "react-router-dom";
import { ProductForm } from "@/components";
import { useTitle } from "@/hooks";
import {
  WindowOpeningPage,
  WindowStylePage,
  WindowTypePage,
} from "@/features/windows";

export const WindowRoutes = () => {
  const location = useLocation();
  const condition = location.pathname.includes("/ventana");

  useTitle(condition, "DiTecno | Ventanas");

  return (
    <section>
      <Routes>
        <Route path="/" element={<WindowOpeningPage />} />
        <Route path="/:opening" element={<WindowStylePage />} />
        <Route path="/:opening/:style" element={<WindowTypePage />} />
        <Route path="/:opening/:style/:type/" element={<ProductForm />} />
      </Routes>
    </section>
  );
};
