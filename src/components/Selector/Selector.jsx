import classes from "./Selector.module.scss";
import { useNavigate } from "react-router-dom";
import { TiArrowBack } from "react-icons/ti";
import { Button } from "@/components";
import { BackArrow } from "./components";

export const Selector = ({ title, description, children }) => {
  const navigate = useNavigate();

  return (
    <section className={classes.heroImage}>
      <div className={classes.shadow}>
        <div className="container">
          <div className={classes.paramsOptions}>
            <h2 className={classes.h2}>{title}</h2>
            <p className={classes.p}>{description}</p>
            <div className={classes.children}>{children}</div>
          </div>

          <div className={classes.button}>
            <Button label={<BackArrow />} parentMethod={() => navigate(-1)} />
          </div>
        </div>
      </div>
    </section>
  );
};
