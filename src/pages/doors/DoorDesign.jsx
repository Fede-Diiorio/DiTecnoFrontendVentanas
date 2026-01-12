import { DisplaySelector } from "@/components";
import { getDoorsDesigns } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const DoorDesign = () => {
  return (
    <SelectionPage
      SelectorComponent={DisplaySelector}
      description={
        "Elegí cual es el diseño que te gustaría aplicar en tu puerta."
      }
      fetcher={getDoorsDesigns}
      getFetchArgs={({ opening, style, type }) => [opening, style, type]}
      getTitleArgs={({ style }) => style}
      title={"Diseño de su puerta"}
    />
  );
};
