import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="profile-page">
      <div className="profile-card d-flex flex-column align-center">
        <h1>My Account</h1>
        <p>Welcome to ShopSphere!</p>

        {user && (
          <>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
          </>
        )}

        <button className="btn-solid theme-danger" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
