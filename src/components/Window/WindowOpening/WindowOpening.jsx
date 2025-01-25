import Selector from "../../Selector/Selector";
import { getWindows } from "../../../utils/getWindows";
import Button from "../../Button/Button";
import { useTitle } from "../../../utils/useTitle";
import { useFetchData } from "../../../utils/useFetchData";

const WindowOpening = () => {
  const { data: openings, loading } = useFetchData(getWindows, []);

  useTitle(openings, `DiTecno | Ventanas`, openings);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <>
      <Selector
        title={"Dirección de apertura"}
        description={"Seleccioná la dirección de apertura para tu ventana."}
      >
        <ul className="optionButtonflex">
          {openings.map((product) => (
            <li key={product.id}>
              <Button to={product.slug}>{product.name}</Button>
            </li>
          ))}
        </ul>
      </Selector>
    </>
  );
};

export default WindowOpening;
