import { Link, useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();

  return (
    <div className="home">
      {location.state?.orderPlaced && (
        <div className="success-message">
          Order Placed Successfully
        </div>
      )}

      <h1>Welcome to ShopNow</h1>

      <p>
        Your one-stop destination for quality products
        at affordable prices.
      </p>

      <Link to="/products" className="btn">
        Start Shopping
      </Link>
    </div>
  );
}

export default Home;