import { ProductPage } from "@/pages";
import { Routes, Route } from "react-router-dom";

export const ProductRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductPage />} />
    </Routes>
  );
};
