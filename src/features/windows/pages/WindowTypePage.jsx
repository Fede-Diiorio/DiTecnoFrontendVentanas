import { DisplaySelector, SelectionComponent } from "@/components";
import { getWindowsTypes } from "@/services";

export const WindowTypePage = () => {
  return (
    <SelectionComponent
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
