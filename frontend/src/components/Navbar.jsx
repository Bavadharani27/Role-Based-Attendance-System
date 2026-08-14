import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";
const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <h2>Attendance System</h2>
      </div>

      <div className="navbar-user">
        <div className="navbar-profile">
          <img
            src={
              user?.profileImage
                ? `http://localhost:5000${user.profileImage}`
                : "/default-profile.png"
            }
            alt="Profile"
          />

          <div>
            <h4>{user?.name}</h4>
            <span>{user?.role}</span>
          </div>
        </div>

        <button
          className="navbar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;