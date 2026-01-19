// components/OptionSelector.tsx
import { Selector, Button } from "@/components";
import { useFetchData } from "@/hooks";
import { useNavigate } from "react-router-dom";

export const OptionSelector = ({
  fetcher,
  fetchArgs = [],
  title,
  description,
  loadingTitle = "Cargando...",
}) => {
  const navigate = useNavigate();
  const { data, loading } = useFetchData(fetcher, fetchArgs);

  if (loading) {
    return <Selector title={loadingTitle} />;
  }

  return (
    <Selector title={title} description={description}>
      <ul className="optionButtonflex">
        {data.map((item) => (
          <li key={item.id}>
            <Button
              label={item.name}
              parentMethod={() => navigate(item.slug)}
            />
          </li>
        ))}
      </ul>
    </Selector>
  );
};
