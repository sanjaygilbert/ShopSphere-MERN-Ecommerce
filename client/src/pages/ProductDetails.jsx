import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Product not found"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingItem = cart.find(
      (item) => item.productId === product._id
    );

    const updatedCart = existingItem
      ? cart.map((item) =>
          item.productId === product._id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        )
      : [
          ...cart,
          {
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity,
          },
        ];

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert("Product added to cart successfully!");
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-details">
      <img
        src={
          product.image ||
          "https://placehold.co/500x500?text=Product"
        }
        alt={product.name}
      />

      <div className="details-info">
        <h1>{product.name}</h1>
        <p>{product.description}</p>

        <h2>₹{product.price.toLocaleString("en-IN")}</h2>

        <p>Category: {product.category}</p>
        <p>Brand: {product.brand}</p>
        <p>⭐ {product.rating} / 5</p>
        <p>Available Stock: {product.stock}</p>

        <label>Quantity:</label>

        <input
          type="number"
          min="1"
          max={product.stock}
          value={quantity}
          onChange={(e) => {
            const value = Number(e.target.value);
            setQuantity(
              Math.min(product.stock, Math.max(1, value || 1))
            );
          }}
          disabled={product.stock === 0}
        />

        <button
          onClick={addToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>

        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
