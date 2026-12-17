import React, { useContext, useState } from "react";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import Brand from "../Brand.jsx";
import { apiRequest } from "../../api.js";

const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, setIsLoggedIn, setRole } = useContext(AuthContext);
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await apiRequest("/api/accounts/logout/", { method: "POST" });
    } catch (error) {
      setLogoutError(error.message || "Unable to log out. Please try again.");
      return;
    }

    setIsLoggedIn(false);
    setRole(null);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
  };

  const handleDashboard = () => {
    const role = localStorage.getItem("role");
    if (role === "patient") {
      navigate("/patient-dashboard");
    } else if (role === "doctor") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/services">Our services</Link>
          <Link to="/about-us">About us</Link>
        </nav>
        <div className="header-actions">
          {logoutError && <span className="header-logout-error" role="alert">{logoutError}</span>}
          {isLoggedIn ? (
            <>
              <button className="header-text-button" onClick={handleLogout} type="button">
                Log out
              </button>
              <button className="header-primary-button" onClick={handleDashboard} type="button">
                Go to dashboard
              </button>
            </>
          ) : (
            <>
              <Link className="header-text-button" to="/login">Log in</Link>
              <Link className="header-primary-button" to="/register">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
