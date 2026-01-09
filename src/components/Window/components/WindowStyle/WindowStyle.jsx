import { useParams } from "react-router-dom";
import { getWindowsStyle, useTitle, useFetchData } from "@/utils";
import { Selector, DisplayWithImage } from "@/components";

export const WindowStyle = () => {
  const { opening } = useParams();

  const { data: styles, loading } = useFetchData(getWindowsStyle, [opening]);

  useTitle(opening, `DiTecno | Ventana apertura ${opening}`);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <DisplayWithImage
      title={"Tipo de ventana"}
      description={"Seleccioná el tipo de ventana que más te guste."}
      data={styles}
    />
  );
};
