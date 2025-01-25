import Selector from "../../Selector/Selector";
import { getDoors } from "../../../utils/getDoors";
import Button from "../../Button/Button";
import { useFetchData } from "../../../utils/useFetchData";

const DoorOpening = () => {
  const { data: openings, loading } = useFetchData(getDoors, []);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <>
      <Selector
        title={"Dirección de apertura"}
        description={
          "Seleccioná la dirección de apertura para su puerta entre las opciones disponibles."
        }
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

export default DoorOpening;
