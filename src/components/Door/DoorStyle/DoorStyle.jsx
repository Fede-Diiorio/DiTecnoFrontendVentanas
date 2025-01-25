import Selector from "../../Selector/Selector";
import { getDoorsStyle } from "../../../utils/getDoors";
import Button from "../../Button/Button";
import { useParams } from "react-router-dom"; // Importa useNavigate
import { useTitle } from "../../../utils/useTitle";
import { useFetchData } from "../../../utils/useFetchData";

const DoorStyle = () => {
  const { opening } = useParams();

  useTitle(opening, `DiTecno | Puertas apertura ${opening}`);

  const { data: styles, loading } = useFetchData(getDoorsStyle, [opening]);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <>
      <Selector
        title={"Cantidad de hojas"}
        description={
          "Seleccioná la cantidad de hojas requerida en su apertura. Tené en cuenta que el ancho máximo de cada puerta es de 1.5 metros."
        }
      >
        <ul className="optionButtonflex">
          {styles.map((product) => (
            <li key={product.id}>
              <Button to={product.slug}>{product.name}</Button>
            </li>
          ))}
        </ul>
      </Selector>
    </>
  );
};

export default DoorStyle;
