import { OptionSelector, SelectionComponent } from "@/components";
import { getWindows } from "@/services";

export const WindowOpeningPage = () => {
  return (
    <SelectionComponent
      SelectorComponent={OptionSelector}
      title={"Dirección de apertura"}
      description={"Seleccioná la dirección de apertura para tu ventana."}
      fetcher={getWindows}
      getFetchArgs={({ opening }) => [opening]}
      getTitleArgs={({ opening }) => opening}
    />
  );
};
