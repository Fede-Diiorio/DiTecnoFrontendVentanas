import { OptionSelector } from "@/components";
import { getDoors } from "@/services";

export const DoorOpening = () => {
  return (
    <OptionSelector
      description={
        "Seleccioná la dirección de apertura para su puerta entre las opciones disponibles."
      }
      fetcher={getDoors}
      title={"Dirección de apertura"}
    />
  );
};
