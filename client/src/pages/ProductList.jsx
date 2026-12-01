import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load products"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="product-page">
      <h1>ShopSphere Products</h1>
      <p>Discover our latest collections</p>

      {products.length === 0 ? (
        <p>No products available yet.</p>
      ) : (
        <div className="product-grid" >
          {products.map((product) => (
            <div className="product-card" key={product._id} onClick={() => navigate(`/products/${product._id}`)}>
              <img
                src={
                  product.image ||
                  "https://placehold.co/400x300?text=Product"
                }
                alt={product.name}
              />

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h2>₹{product.price.toLocaleString("en-IN")}</h2>
                <p>Stock: {product.stock}</p>
                <p>⭐ {product.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
