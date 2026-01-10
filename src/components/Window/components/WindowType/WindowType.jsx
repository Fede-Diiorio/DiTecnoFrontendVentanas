import { useParams } from "react-router-dom";
import { DisplaySelector } from "@/components";
import { getWindowsTypes } from "@/services";
import { useTitle } from "@/hooks";

export const WindowType = () => {
  const { opening, style } = useParams();

  useTitle(opening, `DiTecno | Ventana ${style}`);

  return (
    <DisplaySelector
      fetcher={getWindowsTypes}
      fetchArgs={[opening, style]}
      title="Estilo de ventana"
      description="Seleccioná una de las posibles variantes disponibles en nuestro catálogo."
    />
  );
};
