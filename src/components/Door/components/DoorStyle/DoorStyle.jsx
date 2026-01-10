import { useParams } from "react-router-dom"; // Importa useNavigate
import { OptionSelector } from "@/components";
import { getDoorsStyle } from "@/services";
import { useTitle } from "@/hooks";

export const DoorStyle = () => {
  const { opening } = useParams();

  useTitle(opening, `DiTecno | Puertas apertura ${opening}`);

  return (
    <OptionSelector
      description={
        "Seleccioná la cantidad de hojas requerida en su apertura. Tené en cuenta que el ancho máximo de cada puerta es de 1.5 metros."
      }
      fetcher={getDoorsStyle}
      title={"Cantidad de hojas"}
      fetchArgs={[opening]}
    />
  );
};
