import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const response = await api.get("/orders/admin/all");

      console.log("ADMIN ORDERS API RESPONSE:", response.data);

      const data = response.data;

      if (Array.isArray(data)) {
        setOrders(data);
      } else if (Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
        console.error("Unexpected orders response:", data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, {
        orderStatus: status,
      });

      alert("Order status updated successfully!");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update order status");
    }
  };

  if (loading) return <h2>Loading orders...</h2>;

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Order Management</h1>
      <p>Manage all customer orders from here.</p>

      <div style={{ overflowX: "auto", marginTop: "25px" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
          }}
        >
          <thead>
            <tr style={{ background: "#172554", color: "white" }}>
              <th style={cellStyle}>Order ID</th>
              <th style={cellStyle}>Customer</th>
              <th style={cellStyle}>Total</th>
              <th style={cellStyle}>Payment</th>
              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Update Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" style={cellStyle}>
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td style={cellStyle}>{order._id.slice(-8)}</td>

                  <td style={cellStyle}>{order.user?.name || "Unknown"}</td>

                  <td style={cellStyle}>₹{order.totalPrice}</td>

                  <td style={cellStyle}>{order.paymentMethod || "N/A"}</td>

                  <td style={cellStyle}>{order.orderStatus}</td>

                  <td style={cellStyle}>
                    <select
                      value={order.orderStatus}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      style={{ padding: "8px" }}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cellStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "left",
};
