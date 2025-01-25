import Selector from "../Selector/Selector";
import classes from "./DisplayWithImage.module.scss";
import { Link } from "react-router-dom";

const DisplayWithImage = ({ title, description, data }) => {
  return (
    <>
      <Selector title={title} description={description}>
        <ul className={classes.ul}>
          {data.map((product) => (
            <li key={product.id}>
              <Link to={product.slug} className={classes.link}>
                <img
                  className="doorDesign"
                  src={product.image}
                  alt={product.name}
                />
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

export default DisplayWithImage;
