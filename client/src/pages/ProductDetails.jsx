import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editingReview, setEditingReview] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const currentUserId = user?._id || user?.id;

  const myReview = reviews.find(
    (review) => {
      const reviewUserId =
        review.user?._id || review.user;

      return (
        reviewUserId?.toString() ===
        currentUserId?.toString()
      );
    }
  );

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

  const fetchReviews = async () => {
    try {
      const response = await api.get(`/reviews/${id}`);
      setReviews(response.data.reviews || []);
    } catch (err) {
      console.error("Fetch Reviews Error:", err);
    }
  };

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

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

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert("Product added to cart successfully!");
  };

  const submitReview = async (e) => {
    e.preventDefault();

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setReviewLoading(true);
      setReviewError("");

      const reviewData = {
        rating,
        comment,
      };

      if (editingReview) {
        await api.put(`/reviews/${id}`, reviewData);
      } else {
        await api.post(`/reviews/${id}`, reviewData);
      }

      setComment("");
      setRating(5);
      setEditingReview(false);

      await fetchReviews();
      await fetchProduct();

      alert(
        editingReview
          ? "Review updated successfully!"
          : "Review submitted successfully!"
      );
    } catch (err) {
      setReviewError(
        err.response?.data?.message ||
          "Failed to submit review"
      );
    } finally {
      setReviewLoading(false);
    }
  };

  const editReview = () => {
    setRating(myReview.rating);
    setComment(myReview.comment);
    setEditingReview(true);
  };

  const cancelEdit = () => {
    setRating(5);
    setComment("");
    setEditingReview(false);
    setReviewError("");
  };

  const deleteReview = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your review?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/reviews/${id}`);

      setComment("");
      setRating(5);
      setEditingReview(false);

      await fetchReviews();
      await fetchProduct();

      alert("Review deleted successfully!");
    } catch (err) {
      setReviewError(
        err.response?.data?.message ||
          "Failed to delete review"
      );
    }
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

        <h2>
          ₹{product.price.toLocaleString("en-IN")}
        </h2>

        <p>Category: {product.category}</p>
        <p>Brand: {product.brand}</p>

        <p>
          ⭐ {Number(product.rating || 0).toFixed(1)} / 5
          ({product.numReviews || 0} reviews)
        </p>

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
          {product.stock === 0
            ? "Out of Stock"
            : "Add to Cart"}
        </button>

        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>

      {/* Product Reviews */}

      <div className="product-reviews">
        <h2>Customer Reviews</h2>

        <h3>
          ⭐ {Number(product.rating || 0).toFixed(1)} / 5
        </h3>

        <p>
          Based on {product.numReviews || 0} reviews
        </p>

        {/* Add or Update Review */}

        {user ? (
          myReview && !editingReview ? (
            <div className="my-review">
              <h3>Your Review</h3>

              <p>
                {"⭐".repeat(myReview.rating)}
              </p>

              <p>{myReview.comment}</p>

              <button onClick={editReview}>
                Edit Review
              </button>

              <button onClick={deleteReview}>
                Delete Review
              </button>
            </div>
          ) : (
            <form onSubmit={submitReview}>
              <h3>
                {editingReview
                  ? "Update Your Review"
                  : "Write a Review"}
              </h3>

              <label>Rating:</label>

              <div className="rating-select">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    style={{
                      color:
                        star <= rating ? "#f59e0b" : "#999",
                      background: "none",
                      border: "none",
                      fontSize: "28px",
                      cursor: "pointer",
                    }}
                    aria-label={`Rate ${star} stars`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <textarea
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                placeholder="Write your product review..."
                maxLength={1000}
                required
              />

              {reviewError && (
                <p style={{ color: "red" }}>
                  {reviewError}
                </p>
              )}

              <button
                type="submit"
                disabled={reviewLoading}
              >
                {reviewLoading
                  ? "Saving..."
                  : editingReview
                  ? "Update Review"
                  : "Submit Review"}
              </button>

              {editingReview && (
                <button
                  type="button"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </form>
          )
        ) : (
          <p>
            Please{" "}
            <button onClick={() => navigate("/login")}>
              Login
            </button>{" "}
            to write a review.
          </p>
        )}

        {/* All Customer Reviews */}

        <div className="reviews-list">
          <h3>All Reviews ({reviews.length})</h3>

          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review) => (
              <div
                className="review-card"
                key={review._id}
              >
                <h4>
                  {review.user?.name ||
                    review.name ||
                    "Customer"}
                </h4>

                <p>
                  {"⭐".repeat(review.rating)}
                </p>

                <p>{review.comment}</p>

                <small>
                  {new Date(
                    review.createdAt
                  ).toLocaleDateString("en-IN")}
                </small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
