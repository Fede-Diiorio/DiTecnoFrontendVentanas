import { OptionSelector } from "@/components";
import { getDoorsStyle } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const DoorStyle = () => {
  return (
    <SelectionPage
      SelectorComponent={OptionSelector}
      description={
        "Seleccioná la cantidad de hojas requerida en su apertura. Tené en cuenta que el ancho máximo de cada puerta es de 1.5 metros."
      }
      fetcher={getDoorsStyle}
      getFetchArgs={({ opening }) => [opening]}
      getTitleArgs={({ opening }) => opening}
      title={"Cantidad de hojas"}
    />
  );
};
