import { Route, Routes } from "react-router-dom";
import { CartPage, CheckoutPage, ErrorPage, HeroPage } from "@/pages";
import { DoorRoutes, ProductRoutes, WindowRoutes } from "@/app/routes";

export const AppRoutes = () => {
  return (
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
  );
};
