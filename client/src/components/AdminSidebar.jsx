import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Store,
  LogOut,
  ArrowLeft,
} from "lucide-react";

export default function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingCart,
    },
    {
      name: "Customers",
      path: "/admin/customers",
      icon: Users,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <div className="admin-brand-icon">
          <Store size={25} />
        </div>

        <div>
          <h2>ShopSphere</h2>
          <p>ADMIN PANEL</p>
        </div>
      </div>

      <div className="sidebar-section-title">
        MAIN MENU
      </div>

      <nav className="admin-nav">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/admin"}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="admin-sidebar-bottom">
        <button
          className="sidebar-action"
          onClick={() => navigate("/products")}
        >
          <ArrowLeft size={19} />
          Back to Shop
        </button>

        <button
          className="sidebar-action logout-action"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}
