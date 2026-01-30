import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(() => {
        // fallback demo data
        setProduct({
          id,
          name: "Demo Car",
          price: 9999,
          description: "Demo description for car.",
        });
      });
  }, [id]);

  if (!product) return <div className="animated-card">Loading...</div>;

  return (
    <div className="animated-card" style={{maxWidth: 400}}>
      <h2>{product.name}</h2>
      <div className="product-price" style={{fontSize: "1.3rem"}}>${product.price}</div>
      <div className="product-desc" style={{margin: "1rem 0"}}>{product.description}</div>
      <button className="animated-btn" onClick={() => navigate(-1)}>
        ← Back to List
      </button>
    </div>
  );
}

export default ProductDetails;