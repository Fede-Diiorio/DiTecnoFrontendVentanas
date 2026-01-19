import { useCart, useLocalStorage } from "@/context";
import { useTitle } from "@/hooks";
import { Button, Selector } from "@/components";
import { CartItem } from "./components";
import classes from "./CartView.module.scss";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const CartView = () => {
  const { cart, clearCart, totalQuantity } = useCart();
  const { clearCartFromLocalStorage } = useLocalStorage();
  const navigate = useNavigate();
  const successNotify = () => toast.success("Su carrito se ha vaciado.");

  useTitle(cart, "DiTecno | Carrito", [cart]);

  const handlerClearCart = () => {
    successNotify();
    clearCart();
    clearCartFromLocalStorage();
  };

  if (totalQuantity === 0) {
    return (
      <Selector title={"No tiene productos agregados"}>
        <div className={classes.nav}>
          <Button
            label={"Agregar un producto"}
            parentMethod={() => navigate("/producto")}
          />
        </div>
      </Selector>
    );
  }

  return (
    <Selector title={"Productos agregados"}>
      <div className={classes.items}>
        {cart.map((prod) => (
          <CartItem key={prod.id} {...prod} />
        ))}
      </div>
      <div className={classes.nav}>
        <Button label={"Vaciar carrito"} parentMethod={handlerClearCart} />
        <Button
          label={"Finalizar pedido"}
          parentMethod={() => navigate("/checkout")}
        />
      </div>
    </Selector>
  );
};
