import { type Product, type CartItem } from "../types";
import ProductCard from "./product-card";
import styles from "./store.module.css";

interface StoreProps {
  products: Product[];
  cartItems: CartItem[];
  increaseCartQuantity: (id: number) => void;
  decreaseCartQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
}

const Store = ({
  products,
  cartItems,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeFromCart,
}: StoreProps) => {
  return (
    <>
      <div className={styles.container}>
        {products.map((item) => {
          return (
            <ProductCard
              id={item.id}
              title={item.title}
              imageUrl={item.images[0]}
              price={item.price}
              key={item.id}
              increaseCartQuantity={increaseCartQuantity}
              decreaseCartQuantity={decreaseCartQuantity}
              removeFromCart={removeFromCart}
              cartItems={cartItems}
            />
          );
        })}
      </div>
    </>
  );
};

export default Store;
