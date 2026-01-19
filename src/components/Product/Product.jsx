import { OptionSelector, SelectionComponent } from "@/components";
import { getProductOptions } from "@/utils";

export const Product = () => {
  return (
    <SelectionComponent
      SelectorComponent={OptionSelector}
      description={
        "Seleccioná la opción que necesites para poder comenzar a cargar tu pedido."
      }
      fetcher={getProductOptions}
      title={"Eligí una opción"}
    />
  );
};
