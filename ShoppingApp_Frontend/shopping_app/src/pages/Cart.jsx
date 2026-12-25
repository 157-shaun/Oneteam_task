import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Your Shopping Cart</h1>
        <h3>Your cart is empty!</h3>

        <Link to="/products" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Shopping Cart</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <div>
            <h3>{item.name}</h3>

            <p>
              Price: ₹{item.price.toLocaleString("en-IN")}
            </p>

            <p>Quantity: {item.quantity}</p>

            <p>
              Subtotal: ₹
              {(item.price * item.quantity).toLocaleString("en-IN")}
            </p>
          </div>

          <button
            className="btn remove-btn"
            onClick={() => removeFromCart(item.id)}
          >
            Remove Item
          </button>
        </div>
      ))}

      <h2>
        Total Price: ₹{totalPrice.toLocaleString("en-IN")}
      </h2>

      <Link to="/checkout" className="btn">
        Proceed to Checkout
      </Link>
    </div>
  );
}

export default Cart;