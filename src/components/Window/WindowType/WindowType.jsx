import Selector from "../../Selector/Selector";
import { getWindowsTypes } from "../../../utils/getWindows";
import { useParams } from "react-router-dom";
import { useTitle } from "../../../utils/useTitle";
import DisplayWithImage from "../../DisplayWithImage/DisplayWithImage";
import { useFetchData } from "../../../utils/useFetchData";

const WindowType = () => {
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

export default WindowType;
