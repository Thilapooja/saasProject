import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/dashboard" className="navbar-logo">
          SaaS<span>App</span>
        </Link>

        {/* Navigation links */}
        <nav className="navbar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/plans">Plans</Link>

          {user?.role === "admin" && (
            <Link to="/admin/subscriptions">Admin</Link>
          )}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          <span className="navbar-username">Hello {user?.name}</span>
          <button
            className="navbar-link-btn"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button className="navbar-link-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
