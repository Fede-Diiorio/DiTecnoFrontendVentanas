import { Product, ProductForm } from "@/components";
import { Routes, Route } from "react-router-dom";

export const ProductRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Product />} />
    </Routes>
  );
};
