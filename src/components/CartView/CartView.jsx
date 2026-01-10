import { useCart, useLocalStorage } from "@/context";
import { useTitle } from "@/hooks";
import { Button, Selector } from "@/components";
import { CartItem } from "./components";
import classes from "./CartView.module.scss";
import { toast } from "react-toastify";

export const CartView = () => {
  const { cart, clearCart, totalQuantity } = useCart();
  const { clearCartFromLocalStorage } = useLocalStorage();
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
          <Button to={"/producto"}>Agregar un producto</Button>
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
        <Button onClick={handlerClearCart}>Vaciar carrito</Button>
        <Button to={"/checkout"}>Finalizar pedido</Button>
      </div>
    </Selector>
  );
};
