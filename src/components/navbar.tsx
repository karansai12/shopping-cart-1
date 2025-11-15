import { Offcanvas } from "react-bootstrap";
import type { CartItem, Product } from "../types";

import ProductCard from "./product-card";

interface NavBarProps {
  cartItems: CartItem[];
  products: Product[];
  increaseCartQuantity: (id: number) => void;
  decreaseCartQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
  isOpen:boolean;
  handelOnOpenDrawer:(shouldAutoClose:boolean)=>void;
  handleOnHide:()=>void;

}
const Navbar = ({
  cartItems,
  products,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
  isOpen,
  handelOnOpenDrawer,
  handleOnHide
}: NavBarProps) => {
 

  return (
    <div>
      <button onClick={()=>handelOnOpenDrawer(false)}>
        <span>
          {cartItems.reduce((acc, item) => {
            acc = acc + item.quantity;
            return acc;
          }, 0)}
        </span>
      </button>

      <Offcanvas show={isOpen} onHide={handleOnHide}>
        <Offcanvas.Header>
          <Offcanvas.Title>Cart</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <span>
            total{" "}
            {cartItems.reduce((total, cartItem) => {
              const item = products.find((i) => i.id === cartItem.id);
              return total + (item?.price || 0) * cartItem.quantity;
            }, 0)}
          </span>
          {cartItems.map((item) => {
            const product = products.find((product) => {
              return item.id === product.id;
            });
            if (!product) {
              return null;
            }
            return (
              <ProductCard
                key={product.id}
                id={product.id}
                imageUrl={product.images[0]}
                title={product.title}
                price={product.price}
                cartItems={cartItems}
                increaseCartQuantity={increaseCartQuantity}
                decreaseCartQuantity={decreaseCartQuantity}
                removeFromCart={removeFromCart}
              />
            );
          })}
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default Navbar;
