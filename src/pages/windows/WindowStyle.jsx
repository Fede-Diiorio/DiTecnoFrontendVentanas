import { useParams } from "react-router-dom";
import { DisplaySelector } from "@/components";
import { getWindowsStyle } from "@/services";
import { useTitle } from "@/hooks";

export const WindowStyle = () => {
  const { opening } = useParams();

  useTitle(opening, `DiTecno | Ventana apertura ${opening}`);

  return (
    <DisplaySelector
      fetcher={getWindowsStyle}
      fetchArgs={[opening]}
      title="Tipo de ventana"
      description="Seleccioná el tipo de ventana que más te guste."
    />
  );
};
