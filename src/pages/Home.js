import React from "react";
import CustomerSlider from "../components/CustomerSlider";
import luxuryBg from "../assets/luxury-bg.jpg";
import "../Home.css";

function Home() {
  return (
    <div
      className="home-wrapper"
      style={{ backgroundImage: `url(${luxuryBg})` }}
    >
      <div className="header">
        <h1>Drive Into Luxury</h1>
        <p>Trusted by 1000+ Happy Drivers</p>
      </div>

      <CustomerSlider />
    </div>
  );
}

export default Home;