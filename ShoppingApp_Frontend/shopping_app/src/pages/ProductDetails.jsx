import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="details">
      <img src={product.image} alt={product.name} />

      <div>
        <h1>{product.name}</h1>

        <h3>
          Price: ₹{product.price.toLocaleString("en-IN")}
        </h3>

        <p>Category: {product.category}</p>

        <p>{product.description}</p>

        <button
          className="btn add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products" className="btn">
          Back to Products
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;