import { useState, useEffect } from "react";
import { type Product, type CartItem } from "./types";
import Navbar from "./components/navbar";
import Store from "./components/store";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const fetchData = async () => {
    const url = "https://dummyjson.com/products";
    const response = await fetch(url);
    const data = await response.json();
    setProducts(data.products);
  };
  useEffect(() => {
    fetchData();
  }, []);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const handelOnOpenDrawer = (shouldAutoClose:boolean) => {
    setIsOpen(true);

    if(shouldAutoClose){
      setTimeout(() => {
      setIsOpen(false);
    }, 2000);
    }    
  };

  const handleOnHide = () => {
    setIsOpen(false);
  };

  const increaseCartQuantity = (id: number) => {
    setCartItems((currItem) => {
      if (currItem.find((item) => item.id === id) === undefined) {
        return [...currItem, { id, quantity: 1 }];
      } else {
        return currItem.map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }
    });
    handelOnOpenDrawer(true);
  };
  const decreaseCartQuantity = (id: number) => {
    setCartItems((currItems) => {
      if (currItems.find((item) => item.id === id)?.quantity === 1) {
        return currItems.filter((item) => item.id !== id);
      } else {
        return currItems.map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return item;
          }
        });
      }
    });
  };
  const removeFromCart = (id: number) => {
    setCartItems((currItems) => {
      return currItems.filter((item) => item.id !== id);
    });
  };
  return (
    <>
      <Navbar
        increaseCartQuantity={increaseCartQuantity}
        decreaseCartQuantity={decreaseCartQuantity}
        removeFromCart={removeFromCart}
        cartItems={cartItems}
        products={products}
        isOpen={isOpen}
        handelOnOpenDrawer={handelOnOpenDrawer}
        handleOnHide={handleOnHide}
      />
      <Store
        products={products}
        cartItems={cartItems}
        increaseCartQuantity={increaseCartQuantity}
        decreaseCartQuantity={decreaseCartQuantity}
        removeFromCart={removeFromCart}
      />
    </>
  );
}

export default App;
