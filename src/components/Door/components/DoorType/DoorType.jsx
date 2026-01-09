import { useParams } from "react-router-dom";
import { Selector, DisplayWithImage } from "@/components";
import { getDoorsType, useTitle, useFetchData } from "@/utils";

export const DoorType = () => {
  const { opening, style } = useParams();

  useTitle(style, `DiTecno | Tipos de puerta ${style}`);

  const { data: types, loading } = useFetchData(getDoorsType, [opening, style]);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <DisplayWithImage
      title={"Estilo de la puerta"}
      description={
        "Elegí una de las variantes disponibles en nuestro catálogo."
      }
      data={types}
    />
  );
};
