// components/DisplaySelector.jsx
import { Selector } from "@/components";
import { DisplayWithImage } from "./components";
import { useFetchData } from "@/hooks";

export const DisplaySelector = ({
  fetcher,
  fetchArgs = [],
  title,
  description,
  loadingTitle = "Cargando...",
}) => {
  const { data, loading } = useFetchData(fetcher, fetchArgs);

  if (loading) {
    return <Selector title={loadingTitle} />;
  }

  return (
    <DisplayWithImage title={title} description={description} data={data} />
  );
};
