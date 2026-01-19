import { DisplaySelector, SelectionComponent } from "@/components";
import { getWindowsStyle } from "@/services";

export const WindowStylePage = () => {
  return (
    <SelectionComponent
      SelectorComponent={DisplaySelector}
      description={"Seleccioná el tipo de ventana que más te guste."}
      fetcher={getWindowsStyle}
      getFetchArgs={({ opening }) => [opening]}
      getTitleArgs={({ opening }) => [opening]}
      title={"Tipo de ventana"}
    />
  );
};
