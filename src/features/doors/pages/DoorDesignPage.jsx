import { getDoorsDesigns } from "@/services";
import { DisplaySelector, SelectionComponent } from "@/components";

export const DoorDesignPage = () => {
  return (
    <SelectionComponent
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
