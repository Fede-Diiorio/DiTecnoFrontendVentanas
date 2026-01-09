import { useParams } from "react-router-dom";
import { Selector, DisplayWithImage } from "@/components";
import { getWindowsTypes, useTitle, useFetchData } from "@/utils";

export const WindowType = () => {
  const { opening, style } = useParams();

  const { data: types, loading } = useFetchData(getWindowsTypes, [
    opening,
    style,
  ]);

  useTitle(opening, `DiTecno | Ventana ${style}`);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <DisplayWithImage
      title={"Estilo de ventana"}
      description={
        "Seleccioná una de las posibles variantes disponibles en nuestro catálogo."
      }
      data={types}
    />
  );
};
