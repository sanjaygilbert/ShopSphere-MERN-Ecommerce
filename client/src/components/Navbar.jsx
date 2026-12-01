
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/products" className="navbar-logo">
        ShopSphere
      </Link>

      <div className="navbar-links">
        <Link to="/products">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">🛒 Cart</Link>
        <Link to="/my-orders">My Orders</Link>

        {/* Admin-only link */}
        {user?.role === "admin" && (
          <Link to="/admin/products">Admin Products</Link>
        )}

        {user ? (
          <>
            <Link to="/profile">Profile</Link>
            <button className="btn-solid theme-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
