import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/my-orders");
        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p>Loading your orders...</p>;

  if (error) {
    return <p className="orders-error">{error}</p>;
  }

  return (
    <div className="my-orders">
      <h1>My Orders</h1>

      {location.state?.successMessage && (
        <p className="order-success">
          {location.state.successMessage}
        </p>
      )}

      {orders.length === 0 ? (
        <div className="no-orders">
          <h2>No orders found</h2>
          <p>You haven't placed any orders yet.</p>
          <Link to="/products">Start Shopping</Link>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-header">
              <div>
                <h3>Order #{order._id.slice(-8)}</h3>
                <p>
                  Date:{" "}
                  {new Date(order.createdAt).toLocaleDateString("en-IN")}
                </p>
              </div>

              <span className={`order-status ${order.orderStatus.toLowerCase()}`}>
                {order.orderStatus}
              </span>
            </div>

            <div className="order-products">
              {order.orderItems.map((item, index) => (
                <div className="order-product" key={index}>
                  <img
                    src={
                      item.image ||
                      "https://placehold.co/100x100?text=Product"
                    }
                    alt={item.name}
                  />

                  <div>
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <p>Payment: {order.paymentMethod}</p>
              <h3>
                Total: ₹{order.totalPrice.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="order-address">
              <strong>Delivery Address</strong>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.address}</p>
              <p>
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.state} -{" "}
                {order.shippingAddress.postalCode}
              </p>
              <p>Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
