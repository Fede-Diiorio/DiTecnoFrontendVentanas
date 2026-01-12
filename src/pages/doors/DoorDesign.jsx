import { useParams } from "react-router-dom";
import { DisplaySelector } from "@/components";
import { getDoorsDesigns } from "@/services";
import { useTitle, useFetchData } from "@/hooks";

export const DoorDesign = () => {
  const { opening, style, type } = useParams();

  const { data } = useFetchData(getDoorsDesigns, [opening, style, type]);

  useTitle(data, `DiTecno | Diseños de puerta ${style}`);

  return (
    <DisplaySelector
      fetcher={getDoorsDesigns}
      fetchArgs={[opening, style, type]}
      title="Diseño de su puerta"
      description="Elegí cual es el diseño que te gustaría aplicar en tu puerta."
    />
  );
};
