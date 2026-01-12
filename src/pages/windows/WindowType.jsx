import { DisplaySelector } from "@/components";
import { getWindowsTypes } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const WindowType = () => {
  return (
    <SelectionPage
      SelectorComponent={DisplaySelector}
      description={
        "Seleccioná una de las posibles variantes disponibles en nuestro catálogo."
      }
      fetcher={getWindowsTypes}
      getFetchArgs={({ opening, style }) => [opening, style]}
      getTitleArgs={({ opening }) => opening}
      title={"Estilo de ventana"}
    />
  );
};
