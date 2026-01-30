import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "../Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isDashboardPage = location.pathname === "/dashboard";

  const handleLogout = () => {
    localStorage.removeItem("token"); // or sessionStorage.clear()
    navigate("/login"); // 🔁 redirect to login page
  };

  return (
    <nav className="lux-navbar">
      <div className="nav-left">
        <NavLink to="/" className="brand-name">CarBuySell</NavLink>
        <NavLink to="/" className="nav-btn">Home</NavLink>
        <NavLink to="/products" className="nav-btn">Products</NavLink>
        <NavLink to="/post-car" className="nav-btn">Post a Car</NavLink>
        <NavLink to="/dashboard" className="nav-btn">Dashboard</NavLink>
      </div>

      {isDashboardPage && (
        <div className="nav-right">
          <button className="nav-logout" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;