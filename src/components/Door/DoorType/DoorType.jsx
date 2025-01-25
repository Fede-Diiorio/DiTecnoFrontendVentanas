import Selector from "../../Selector/Selector";
import { getDoorsType } from "../../../utils/getDoors";
import { useParams } from "react-router-dom";
import { useTitle } from "../../../utils/useTitle";
import DisplayWithImage from "../../DisplayWithImage/DisplayWithImage";
import { useFetchData } from "../../../utils/useFetchData";

const DoorType = () => {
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

export default DoorType;
