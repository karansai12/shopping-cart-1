import { Button, Card } from "react-bootstrap";

interface Props {
  title: string;
  imageUrl: string;
  id:number
  price: number;
  cartItems:CartItem[]
  increaseCartQuantity:(id:number)=> void
  decreaseCartQuantity:(id:number)=>void
  removeFromCart:(id:number)=> void
}

interface  CartItem {
  id:number
  quantity:number
}

const ProductCard = ({id, title, imageUrl, price,increaseCartQuantity,decreaseCartQuantity,removeFromCart, cartItems }: Props) => {
    
const quantity = cartItems.find((item)=>{ return item.id === id})?.quantity || 0
 
  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={imageUrl}
        height="200px"
        style={{ objectFit: "cover" }}
      />
      <Card.Body>
        <Card.Title className="d-flex justify-content-between align-items-baseline mb-4">
          <span className="fs-2">{title}</span>
          <span className="ms-2 text-muted">${price}</span>
        </Card.Title>
        <div className="mt-auto">
          {quantity === 0 ? (
            <Button className="w-100" onClick={() => increaseCartQuantity(id)}>
              + Add To Cart
            </Button>
          ) : (
            <>
              <div
                className="d-flex align-item-center flex-column"
                style={{ gap: ".5rem" }}
              >
                <div className="d-flex align-items-center justify-content-center">
                  <Button
                    className="w-100"
                    onClick={() => decreaseCartQuantity(id)}
                  >
                    -
                  </Button>
                  <span className="fs-3">{quantity}</span>in cart
                </div>
                <Button
                  onClick={() => {
                    increaseCartQuantity(id);
                  }}
                >
                  +
                </Button>
              </div>
              <Button
                onClick={() => removeFromCart(id)}
                variant="danger"
                size="sm"
              >
                Remove
              </Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
