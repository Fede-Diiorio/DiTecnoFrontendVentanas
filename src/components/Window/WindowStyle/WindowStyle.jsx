import Selector from "../../Selector/Selector";
import { getWindowsStyle } from "../../../utils/getWindows";
import { useParams } from "react-router-dom";
import { useTitle } from "../../../utils/useTitle";
import { useFetchData } from "../../../utils/useFetchData";
import DisplayWithImage from "../../DisplayWithImage/DisplayWithImage";

const WindowStyle = () => {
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

export default WindowStyle;
