import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    payment: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    clearCart();

    navigate("/", {
      replace: true,
      state: { orderPlaced: true }
    });
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter a valid 10-digit phone number"
          required
        />

        <label>Payment Method</label>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={formData.payment === "Cash on Delivery"}
              onChange={handleChange}
              required
            />
            Cash on Delivery
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={formData.payment === "UPI"}
              onChange={handleChange}
              required
            />
            UPI
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="Credit/Debit Card"
              checked={formData.payment === "Credit/Debit Card"}
              onChange={handleChange}
              required
            />
            Credit/Debit Card
          </label>
        </div>

        <h3>
          Total Amount: ₹{totalPrice.toLocaleString("en-IN")}
        </h3>

        <button type="submit" className="btn">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;