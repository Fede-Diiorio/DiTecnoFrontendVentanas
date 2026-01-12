import { OptionSelector } from "@/components";
import { getDoors } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const DoorOpening = () => {
  return (
    <SelectionPage
      SelectorComponent={OptionSelector}
      description={
        "Seleccioná la dirección de apertura para su puerta entre las opciones disponibles."
      }
      fetcher={getDoors}
      title={"Dirección de apertura"}
    />
  );
};
