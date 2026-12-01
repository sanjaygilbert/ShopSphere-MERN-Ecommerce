import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";
import { useEffect, useState } from "react";
import { Package, ShoppingCart, Users, IndianRupee, TrendingUp,} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/orders/admin/stats");
        setStats(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <h2 className="dashboard-message">Loading dashboard...</h2>;
  }

  if (error) {
    return <h2 className="dashboard-message">{error}</h2>;
  }

  const cards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
      color: "#2563eb",
      path: "/admin/products",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "#9333ea",
      path: "/admin/orders",
    },
    {
      title: "Total Customers",
      value: stats.totalUsers,
      icon: Users,
      color: "#059669",
      path: "/admin/customers",
    },
    {
      title: "Total Revenue",
      value: `₹${(stats.totalRevenue || 0).toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "#ea580c",
      path: "/admin/orders",
    },
  ];

  // Real monthly revenue from MongoDB
  const chartData = (stats.monthlyRevenue || []).map((item) => {
    const [year, month] = item._id.split("-");

    const monthName = new Date(
      Number(year),
      Number(month) - 1
    ).toLocaleString("en-IN", { month: "short" });

    return {
      month: `${monthName} ${year}`,
      revenue: item.revenue,
    };
  });

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening with ShopSphere.</p>
        </div>

        <span className="dashboard-live">
          <span className="live-dot"></span>
          Live Statistics
        </span>
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-stats">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              className="dashboard-card"
              key={card.title}
              onClick={() => navigate(card.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate(card.path);
              }}
            >
              <div
                className="dashboard-card-icon"
                style={{
                  background: `${card.color}18`,
                  color: card.color,
                }}
              >
                <Icon size={25} />
              </div>

              <p>{card.title}</p>
              <h2>{card.value}</h2>

              <span className="dashboard-card-link">
                View details →
              </span>
            </div>
          );
        })}
      </div>

      {/* Real Revenue Chart */}
      <div className="dashboard-panel">
        <div className="panel-heading">
          <div>
            <h2>
              <TrendingUp size={21} />
              Revenue Analytics
            </h2>
            <p>Actual monthly revenue from MongoDB</p>
          </div>
        </div>

        <div className="dashboard-chart">
          {chartData.length === 0 ? (
            <p className="dashboard-message">
              No revenue data available yet.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip
                  formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Revenue",
                  ]}
                />

                <Bar
                  dataKey="revenue"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="dashboard-panel recent-orders-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent Orders</h2>
            <p>Latest customer purchases</p>
          </div>

          <button
            className="view-all-button"
            onClick={() => navigate("/admin/orders")}
          >
            View All
          </button>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Order Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="4">No orders found.</td>
                </tr>
              ) : (
                stats.recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.user?.name || "Unknown"}</td>

                    <td>
                      ₹{(order.totalPrice || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`order-status ${String(
                          order.orderStatus
                        ).toLowerCase()}`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td>
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
