import { Route, Routes } from "react-router-dom";
import { ProductForm } from "@/components";
import { useLocation } from "react-router-dom";
import { useTitle } from "@/hooks";
import {
  DoorDesignPage,
  DoorOpeningPage,
  DoorStylePage,
  DoorTypePage,
} from "@/features/doors";

export const DoorRoutes = () => {
  const location = useLocation();
  const condition = location.pathname.includes("/puerta");
  useTitle(condition, "DiTecno | Puertas");

  return (
    <Routes>
      <Route path="/" element={<DoorOpeningPage />} />
      <Route path="/:opening" element={<DoorStylePage />} />
      <Route path="/:opening/:style/" element={<DoorTypePage />} />
      <Route path="/:opening/:style/:type" element={<DoorDesignPage />} />
      <Route path="/:opening/:style/:type/:design" element={<ProductForm />} />
    </Routes>
  );
};
