import classes from "./Button.module.scss";

export const Button = ({
  label,
  parentMethod,
  type = "button",
  disabled = false,
}) => {
  return (
    <button
      onClick={parentMethod}
      className={classes.button}
      type={type}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
