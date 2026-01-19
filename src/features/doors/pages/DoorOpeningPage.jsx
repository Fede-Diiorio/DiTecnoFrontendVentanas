import { OptionSelector, SelectionComponent } from "@/components";
import { getDoors } from "@/services";

export const DoorOpeningPage = () => {
  return (
    <SelectionComponent
      SelectorComponent={OptionSelector}
      description={
        "Seleccioná la dirección de apertura para su puerta entre las opciones disponibles."
      }
      fetcher={getDoors}
      title={"Dirección de apertura"}
    />
  );
};
