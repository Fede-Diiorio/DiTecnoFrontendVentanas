import { OptionSelector } from "@/components";
import { useParams } from "react-router-dom";
import { useTitle } from "@/hooks";
import { getWindows } from "@/services";

export const WindowOpening = () => {
  const { opening } = useParams();
  useTitle(opening, `DiTecno | Ventanas`, opening);

  return (
    <OptionSelector
      description={"Seleccioná la dirección de apertura para tu ventana."}
      fetcher={getWindows}
      title={"Dirección de apertura"}
      fetchArgs={[opening]}
    />
  );
};
