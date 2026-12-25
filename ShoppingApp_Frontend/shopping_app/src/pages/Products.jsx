import { Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function Products() {
  const { addToCart } = useCart();

  return (
    <div className="container">
      <h1>Our Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>Price: ₹{product.price.toLocaleString("en-IN")}</p>

            <Link
              to={`/product/${product.id}`}
              className="btn"
            >
              View Details
            </Link>

            <button
              onClick={() => addToCart(product)}
              className="btn add-btn"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;