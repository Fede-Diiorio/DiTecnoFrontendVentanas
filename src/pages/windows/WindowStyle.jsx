import { DisplaySelector } from "@/components";
import { getWindowsStyle } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const WindowStyle = () => {
  return (
    <SelectionPage
      SelectorComponent={DisplaySelector}
      description={"Seleccioná el tipo de ventana que más te guste."}
      fetcher={getWindowsStyle}
      getFetchArgs={({ opening }) => [opening]}
      getTitleArgs={({ opening }) => [opening]}
      title={"Tipo de ventana"}
    />
  );
};
