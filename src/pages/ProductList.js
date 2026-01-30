import React from "react";
import "../Product.css";
import { loadRazorpay } from "../utils/razorpay";

// ✅ Import images manually
import car1 from "../assets/car1.jpg";
import car2 from "../assets/car2.jpg";
import car3 from "../assets/car3.jpg";
import car4 from "../assets/car4.jpg";
import car5 from "../assets/car5.jpg";

const dummyProducts = [
  {
    id: 1,
    name: "Skoda",
    price: 72500,
    description: "Luxurious crossover with sporty design.",
    image: car1,
  },
  {
    id: 2,
    name: "Swift",
    price: 62900,
    description: "Premium SUV packed with features.",
    image: car2,
  },
  {
    id: 3,
    name: "lamour Gini",
    price: 44900,
    description: "Compact luxury SUV perfect for city.",
    image: car3,
  },
  {
    id: 4,
    name: "Farrier",
    price: 17420,
    description: "India's favorite stylish mid-size SUV.",
    image: car4,
  },
  {
    id: 5,
    name: "Fortuner",
    price: 12900,
    description: "Spacious family sedan with elegance.",
    image: car5,
  },
];

const ProductList = () => {
  const handlePayment = async (product) => {
    const isLoaded = await loadRazorpay();

    if (!isLoaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    const options = {
      key: "rzp_test_RZdgbI7Gk6yzgZ",
      amount: product.price * 100,
      currency: "INR",
      name: "CarBuySell",
      description: `Buying ${product.name}`,
      image: product.image,
      handler: function (response) {
        alert("✅ Payment Successful! ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Customer",
        email: "user@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#ff6600",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="product-wrapper">
      <h2 className="product-heading">Available Luxury Cars</h2>
      <div className="product-grid">
        {dummyProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="image-box">
              <img src={product.image} alt={product.name} className="product-img" />
            </div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">₹{product.price.toLocaleString()}</p>
            <button className="product-buy-btn" onClick={() => handlePayment(product)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;