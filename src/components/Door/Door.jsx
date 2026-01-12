import { Route, Routes } from "react-router-dom";
import { ProductForm } from "@/components";
import { useLocation } from "react-router-dom";
import { useTitle } from "@/hooks";
import { DoorDesign, DoorOpening, DoorStyle, DoorType } from "@/pages/doors";

export const Door = () => {
  const location = useLocation();
  const condition = location.pathname.includes("/puerta");
  useTitle(condition, "DiTecno | Puertas");

  return (
    <section>
      <div>
        <Routes>
          <Route path="/" element={<DoorOpening />} />
          <Route path="/:opening" element={<DoorStyle />} />
          <Route path="/:opening/:style/" element={<DoorType />} />
          <Route path="/:opening/:style/:type" element={<DoorDesign />} />
          <Route
            path="/:opening/:style/:type/:design"
            element={<ProductForm />}
          />
        </Routes>
      </div>
    </section>
  );
};
