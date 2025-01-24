import classes from "../ProductForm.module.scss";

const TwoCasement = ({ formData, handleInputChange, typeSpecification }) => {
  const {
    minHeight,
    maxHeight,
    minWidth,
    maxWidth,
    minWidthCasement,
    maxWidthCasement,
    casementName,
  } = typeSpecification;

  return (
    <div className={classes.fields}>
      <div className={classes.field}>
        <label>Ancho [metros]: </label>
        <input
          type="number"
          min={minWidth}
          max={maxWidth}
          name="width"
          step={0.01}
          value={formData.width}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className={classes.field}>
        <label>Alto [metros]: </label>
        <input
          type="number"
          min={minHeight}
          max={maxHeight}
          name="height"
          step={0.01}
          value={formData.height}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className={classes.field}>
        <label>
          {casementName ? casementName : "Medida de hoja [metros]"}:{" "}
        </label>
        <input
          type="number"
          min={minWidthCasement}
          max={maxWidthCasement}
          name="casement"
          step={0.01}
          value={formData.casement}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className={classes.field}>
        <label>Cantidad: </label>
        <input
          type="number"
          min={1}
          name="quantity"
          value={formData.quantity}
          onChange={handleInputChange}
          required
        />
      </div>
    </div>
  );
};

export default TwoCasement;
