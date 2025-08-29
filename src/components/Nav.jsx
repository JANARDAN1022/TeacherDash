import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Nav() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1 onClick={() => navigate("/")}>TeacherDash</h1>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
          Students
        </Link>
        <Link
          to="/students/new"
          className={`nav-link ${isActive("/students/new") ? "active" : ""}`}
        >
          Add Student
        </Link>
        <Link
          to="/analytics"
          className={`nav-link ${isActive("/analytics") ? "active" : ""}`}
        >
          Analytics
        </Link>
      </div>
      <div className="nav-actions">
        <button
          onClick={toggleTheme}
          className="theme-toggle-btn"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}
