import classes from "./Hero.module.scss";
import logo from "@/assets/ditecnoLogoCompleto.png";
import { Button } from "@/components";
import { useTitle } from "@/hooks";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  useTitle();
  const navigate = useNavigate();

  return (
    <section className={classes.heroImage}>
      <div className={classes.shadow}>
        <div className="container">
          <div className={classes.paramsOptions}>
            <div className={classes.title}>
              <img src={logo} alt="Logo de DiTeno aberturas" />
              <h1>DiTecno, aberturas de PVC</h1>
              <h3>Aberturas de PVC</h3>
            </div>
            <div className={`container ${classes.steps}`}>
              <h4>Eligí la puerta y ventana que necesitás en pocos pasos</h4>
              <Button
                label={"Comenzar"}
                parentMethod={() => navigate("/producto")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
