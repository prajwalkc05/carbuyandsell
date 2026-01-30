import React, { useEffect, useState } from "react";
import "../Product.css";
import { loadRazorpay } from "../utils/razorpay";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Failed to fetch products:", err));
  }, []);

  const handlePayment = async (product) => {
    const res = await loadRazorpay();
    if (!res) return alert("Razorpay SDK failed to load. Try again.");

    const options = {
      key: "rzp_test_RZdgbI7Gk6yzgZ", // ✅ Use your actual Razorpay test key
      amount: product.price * 100, // ₹ to paise
      currency: "INR",
      name: "Car BuySell",
      description: `Buying ${product.name}`,
      image: product.image || "https://yourlogo.com/logo.png", // Optional fallback logo
      handler: function (response) {
        alert(`✅ Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        // TODO: call backend to save order, verify signature, etc.
      },
      prefill: {
        name: "User",
        email: "user@example.com",
        contact: product.phone || "9999999999"
      },
      theme: {
        color: "#ff6600",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="product-wrapper">
      <h2 className="product-heading">Available Luxury Cars</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            {product.image ? (
              <img src={product.image} alt={product.name} className="product-img" />
            ) : (
              <div className="product-img-placeholder">🚗</div>
            )}

            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">₹{product.price}</p>
            {product.phone && (
              <p className="phone">📞 {product.phone}</p>
            )}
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