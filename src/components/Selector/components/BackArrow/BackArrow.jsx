import { TiArrowBack } from "react-icons/ti";
import classes from "./BackArrow.module.scss";

export const BackArrow = () => {
  return (
    <div className={classes.container}>
      <TiArrowBack className={classes.backArrow} />
      <p className={classes.paragraph}>Volver</p>
    </div>
  );
};
