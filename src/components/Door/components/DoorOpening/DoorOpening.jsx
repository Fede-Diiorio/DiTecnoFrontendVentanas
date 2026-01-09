import { Selector, Button } from "@/components";
import { getDoors, useFetchData } from "@/utils";

export const DoorOpening = () => {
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
