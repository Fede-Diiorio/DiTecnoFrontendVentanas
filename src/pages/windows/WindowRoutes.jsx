import { Route, Routes, useLocation } from "react-router-dom";
import { WindowOpening, WindowStyle, WindowType } from "@/pages/windows";
import { ProductForm } from "@/components";
import { useTitle } from "@/hooks";

export const WindowRoutes = () => {
  const location = useLocation();
  const condition = location.pathname.includes("/ventana");

  useTitle(condition, "DiTecno | Ventanas");

  return (
    <section>
      <Routes>
        <Route path="/" element={<WindowOpening />} />
        <Route path="/:opening" element={<WindowStyle />} />
        <Route path="/:opening/:style" element={<WindowType />} />
        <Route path="/:opening/:style/:type/" element={<ProductForm />} />
      </Routes>
    </section>
  );
};
