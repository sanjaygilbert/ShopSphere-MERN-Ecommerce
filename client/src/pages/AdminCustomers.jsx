import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await api.get("/users");

        setCustomers(response.data.users || []);
        setTotalUsers(response.data.totalUsers || 0);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load customers");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  if (loading) return <h2>Loading customers...</h2>;

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Customer Management</h1>
      <p>Manage all registered ShopSphere customers.</p>

      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "25px",
          borderRadius: "10px",
          width: "200px",
          boxShadow: "0 2px 8px #ddd",
        }}
      >
        <h3>Total Customers</h3>
        <h1 style={{ color: "#2563eb" }}>{totalUsers}</h1>
      </div>

      <div style={{ overflowX: "auto", marginTop: "30px" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
          }}
        >
          <thead>
            <tr style={{ background: "#172554", color: "white" }}>
              <th style={cellStyle}>Customer ID</th>
              <th style={cellStyle}>Name</th>
              <th style={cellStyle}>Email</th>
              <th style={cellStyle}>Role</th>
              <th style={cellStyle}>Registered Date</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="5" style={cellStyle}>
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer._id}>
                  <td style={cellStyle}>{customer._id.slice(-8)}</td>

                  <td style={cellStyle}>{customer.name}</td>

                  <td style={cellStyle}>{customer.email}</td>

                  <td style={cellStyle}>{customer.role}</td>

                  <td style={cellStyle}>
                    {customer.createdAt
                      ? new Date(customer.createdAt).toLocaleDateString()
                      : "N/A"}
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
