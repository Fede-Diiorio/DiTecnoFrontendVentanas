import Selector from "../../Selector/Selector";
import { getWindows } from "../../../utils/getWindows";
import { useEffect, useState } from "react";
import Button from "../../Button/Button";
import { useTitle } from "../../../utils/useTitle";
import { useNavigate } from "react-router-dom";

const WindowOpening = () => {
  const [openings, setOpenings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useTitle(openings, `DiTecno | Ventanas`, openings);

  useEffect(() => {
    setLoading(true);

    getWindows()
      .then((data) => {
        if (data.status === 404) {
          navigate("/error", { replace: true });
        } else {
          setOpenings(data);
        }
      })
      .catch(() => {
        // En caso de error en la solicitud, también redirige a /error
        navigate("/error", { replace: true });
      })
      .finally(() => setLoading(false));
  }, []);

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
