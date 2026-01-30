import React from "react";
import "../Dashboard.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-box">
        <h1>Welcome Back, Driver! 👋</h1>
        <p className="dashboard-tagline">Manage your luxury car listings from here.</p>

        <div className="stats-grid">
          <div className="stat-card">
            <h2>12</h2>
            <p>Total Cars Posted</p>
          </div>
          <div className="stat-card">
            <h2>5</h2>
            <p>Pending Reviews</p>
          </div>
          <div className="stat-card">
            <h2>2</h2>
            <p>Sold Cars</p>
          </div>
        </div>

        <div className="dashboard-actions">
          <button className="dash-btn" onClick={() => navigate("/post-car")}>➕ Post a Car</button>
          <button className="dash-btn" onClick={() => navigate("/products")}>📦 View Products</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;