import { useParams } from "react-router-dom";
import { Selector, DisplayWithImage } from "@/components";
import { getDoorsDesigns, useTitle, useFetchData } from "@/utils";

export const DoorDesign = () => {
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
