import Selector from "../../Selector/Selector";
import { getDoorsDesigns } from "../../../utils/getDoors";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import classes from "./DoorDesign.module.scss";
import { useTitle } from "../../../utils/useTitle";

const DoorDesign = () => {
  const { opening, style, type } = useParams();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useTitle(designs, `DiTecno | Diseños de puerta ${style}`);

  useEffect(() => {
    setLoading(true);

    getDoorsDesigns(opening, style, type)
      .then((data) => {
        if (data.status === 404) {
          navigate("/error", { replace: true });
        } else {
          setDesigns(data);
        }
      })
      .catch(() => {
        // En caso de error en la solicitud, también redirige a /error
        navigate("/error", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [opening, style, type]);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <>
      <Selector
        title={"Diseño de su puerta"}
        description={
          "Elegí cual es el diseño que te gustaría aplicar en tu puerta."
        }
      >
        <ul className={classes.ul}>
          {designs.map((product) => (
            <li key={product.id}>
              <Link className={classes.link} to={product.slug}>
                <img src={product.image} alt={product.name} />
                <p className={classes.paragraph}>
                  <strong>Descripción: </strong>
                  {product.name}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Selector>
    </>
  );
};

export default DoorDesign;
