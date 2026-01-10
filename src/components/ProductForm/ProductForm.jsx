import classes from "./ProductForm.module.scss";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { handleInputChange, initializeFormData, handleSubmit } from "@/utils";
import { useTitle } from "@/hooks";
import { getColors, getWindowSpecification, getDoorModel } from "@/services";
import { Selector } from "@/components";
import { useCart } from "@/context";
import { ColorSelector, GlassOptions, CasementComponent } from "./components";

export const ProductForm = () => {
  const navigate = useNavigate();
  const { opening, style, type, design } = useParams();
  const [colors, setColors] = useState([]);
  const [typeSpecification, setTypeSpecification] = useState({});
  const [formData, setFormData] = useState(
    initializeFormData(opening, style, type, design)
  );
  const [loading, setLoading] = useState(true);

  const { addItem } = useCart();

  // Obtener especificaciones del product
  if (!design) {
    useTitle(opening, `DiTecno | Ventanas - Formulario`);
    useEffect(() => {
      getWindowSpecification(opening, style, type)
        .then((specification) => {
          if (!specification.id) {
            // Redirigir si el objeto no tiene un ID válido
            navigate("/error", { replace: true });
          } else {
            setTypeSpecification(specification);
          }
        })
        .catch(() => {
          // Manejar errores inesperados y redirigir
          navigate("/error", { replace: true });
        });
    }, [opening, style, type]);
  } else {
    useTitle(opening, `DiTecno | Puertas - Formulario`);
    useEffect(() => {
      getDoorModel(opening, style, type, design)
        .then((specification) => {
          if (!specification.id) {
            // Redirigir si el objeto no tiene un ID válido
            navigate("/error", { replace: true });
          } else {
            setTypeSpecification(specification);
          }
        })
        .catch(() => {
          // Manejar errores inesperados y redirigir
          navigate("/error", { replace: true });
        });
    }, [opening, style, type, design]);
  }

  // Obtener colores disponibles
  useEffect(() => {
    setLoading(true);

    getColors()
      .then(setColors)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Selector title={"Cargando..."}></Selector>;
  }

  return (
    <Selector
      title={"Cargar producto"}
      description={
        "Completá el formulario para cargar el producto generado a tu pedido."
      }
    >
      <form
        className={classes.form}
        onSubmit={(e) => handleSubmit(e, formData, addItem, navigate)}
      >
        <div className={classes.formContainer}>
          <img
            src={typeSpecification.imageType}
            alt={typeSpecification.name}
            className={classes.image}
          />

          {/* Renderizar el componente correspondiente según la cantidad de hojas */}
          <CasementComponent
            casementQuantity={typeSpecification.casementQuantity}
            formData={formData}
            typeSpecification={typeSpecification}
            handleInputChange={(e) =>
              handleInputChange(e, formData, setFormData)
            }
          />
        </div>

        {/* Renderizar las opciones de vidrio si es una ventana */}
        <GlassOptions
          formData={formData}
          handleInputChange={(e) => handleInputChange(e, formData, setFormData)}
        />

        <ColorSelector
          colors={colors}
          formData={formData}
          handleInputChange={(e) => handleInputChange(e, formData, setFormData)}
        />

        <input
          type="submit"
          value="Agregar al carrito"
          className={classes.submit}
        />
      </form>
    </Selector>
  );
};
