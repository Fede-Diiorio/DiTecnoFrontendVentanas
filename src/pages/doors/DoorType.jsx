import { DisplaySelector } from "@/components";
import { getDoorsType } from "@/services";
import { SelectionPage } from "@/pages/shared";

export const DoorType = () => (
  <SelectionPage
    SelectorComponent={DisplaySelector}
    title="Estilo de la puerta"
    description="Elegí una de las variantes disponibles en nuestro catálogo."
    fetcher={getDoorsType}
    getFetchArgs={({ opening, style }) => [opening, style]}
    getTitleArgs={({ style }) => style}
  />
);
