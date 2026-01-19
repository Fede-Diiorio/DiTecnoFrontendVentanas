import { DisplaySelector, SelectionComponent } from "@/components";
import { getDoorsType } from "@/services";

export const DoorTypePage = () => (
  <SelectionComponent
    SelectorComponent={DisplaySelector}
    title="Estilo de la puerta"
    description="Elegí una de las variantes disponibles en nuestro catálogo."
    fetcher={getDoorsType}
    getFetchArgs={({ opening, style }) => [opening, style]}
    getTitleArgs={({ style }) => style}
  />
);
