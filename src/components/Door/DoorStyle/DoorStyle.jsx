import Selector from "../../Selector/Selector";
import { getDoorsStyle } from "../../../utils/getDoors";
import { useEffect, useState } from "react";
import Button from "../../Button/Button";
import { useParams, useNavigate } from "react-router-dom"; // Importa useNavigate
import { useTitle } from "../../../utils/useTitle";

const DoorStyle = () => {
  const { opening } = useParams();
  const navigate = useNavigate(); // Hook para redirigir
  const [styles, setStyles] = useState([]);
  const [loading, setLoading] = useState(true);

  useTitle(opening, `DiTecno | Puertas apertura ${opening}`);

  useEffect(() => {
    setLoading(true);

    getDoorsStyle(opening)
      .then((data) => {
        if (data.status === 404) {
          // Si no se obtienen estilos válidos, redirige a /error
          navigate("/error", { replace: true });
        } else {
          setStyles(data);
        }
      })
      .catch(() => {
        // En caso de error en la solicitud, también redirige a /error
        navigate("/error", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [opening, navigate]);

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
