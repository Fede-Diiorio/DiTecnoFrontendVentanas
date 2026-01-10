import { useParams } from "react-router-dom";
import { DisplaySelector } from "@/components";
import { getDoorsType } from "@/services";
import { useTitle } from "@/hooks";

export const DoorType = () => {
  const { opening, style } = useParams();

  useTitle(style, `DiTecno | Tipos de puerta ${style}`);

  return (
    <DisplaySelector
      fetcher={getDoorsType}
      fetchArgs={[opening, style]}
      title="Estilo de la puerta"
      description="Elegí una de las variantes disponibles en nuestro catálogo."
    />
  );
};
