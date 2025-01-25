import Selector from "../../Selector/Selector";
import { getDoorsDesigns } from "../../../utils/getDoors";
import { useParams } from "react-router-dom";
import { useTitle } from "../../../utils/useTitle";
import DisplayWithImage from "../../DisplayWithImage/DisplayWithImage";
import { useFetchData } from "../../../utils/useFetchData";

const DoorDesign = () => {
  const { opening, style, type } = useParams();

  const { data: designs, loading } = useFetchData(getDoorsDesigns, [
    opening,
    style,
    type,
  ]);

  useTitle(designs, `DiTecno | Diseños de puerta ${style}`);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <DisplayWithImage
      title={"Diseño de su puerta"}
      description={
        "Elegí cual es el diseño que te gustaría aplicar en tu puerta."
      }
      data={designs}
    />
  );
};

export default DoorDesign;
