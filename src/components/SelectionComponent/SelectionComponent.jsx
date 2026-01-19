import { useParams, useLocation } from "react-router-dom";
import { useTitle } from "@/hooks";

export const SelectionComponent = ({
  SelectorComponent,
  title,
  description,
  fetcher,
  getFetchArgs,
  getTitleArgs,
}) => {
  const params = useParams();
  const location = useLocation();

  const fetchArgs = getFetchArgs ? getFetchArgs(params, location) : [];
  const titleArgs = getTitleArgs ? getTitleArgs(params, location) : undefined;

  useTitle(titleArgs, title);

  return (
    <SelectorComponent
      title={title}
      description={description}
      fetcher={fetcher}
      fetchArgs={fetchArgs}
    />
  );
};
