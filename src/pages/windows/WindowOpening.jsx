import { OptionSelector } from "@/components";
import { getWindows } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const WindowOpening = () => {
  return (
    <SelectionPage
      SelectorComponent={OptionSelector}
      title={"Dirección de apertura"}
      description={"Seleccioná la dirección de apertura para tu ventana."}
      fetcher={getWindows}
      getFetchArgs={({ opening }) => [opening]}
      getTitleArgs={({ opening }) => opening}
    />
  );
};
