import { OptionSelector } from "@/components";
import { useLocation } from "react-router-dom";
import { useTitle } from "@/hooks";
import { getProductOptions } from "@/utils";

export const Product = () => {
  const location = useLocation();
  const condition = location.pathname.includes("/producto");

  useTitle(condition, "DiTecno | Selección de producto");

  return (
    <OptionSelector
      description={
        "Seleccioná la opción que necesites para poder comenzar a cargar tu pedido."
      }
      fetcher={getProductOptions}
      title={"Eligí una opción"}
    />
  );
};
