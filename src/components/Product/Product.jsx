import { OptionSelector } from "@/components";
import { getProductOptions } from "@/utils";
import { SelectionPage } from "@/pages/shared";

export const Product = () => {
  return (
    <SelectionPage
      SelectorComponent={OptionSelector}
      description={
        "Seleccioná la opción que necesites para poder comenzar a cargar tu pedido."
      }
      fetcher={getProductOptions}
      title={"Eligí una opción"}
    />
  );
};
