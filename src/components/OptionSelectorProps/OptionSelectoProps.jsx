// components/OptionSelector.tsx
import { Selector, Button } from "@/components";
import { useFetchData } from "@/utils";

export const OptionSelector = ({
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
    <Selector title={title} description={description}>
      <ul className="optionButtonflex">
        {data.map((item) => (
          <li key={item.id}>
            <Button to={item.slug}>{item.name}</Button>
          </li>
        ))}
      </ul>
    </Selector>
  );
};
