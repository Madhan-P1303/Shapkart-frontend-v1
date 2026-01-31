import React from "react";
import { useLocation, useNavigate } from "react-router-dom";


export default function ProductDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const product = state?.product;

  if (!product) {
    return (
      <div className="checkout-container empty">
        <h2>Product not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="checkout-content">
        <div className="shipping-box">
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </div>

        <div className="summary-box">
          <h2>{product.name}</h2>
          <p>{product.brand}</p>
          <h3>${product.price}</h3>

          <p style={{ marginTop: "10px" }}>
            This is a high-quality product with premium build and excellent
            performance. Ideal for daily and professional use.
          </p>

          <button className="payment-btn" onClick={() => navigate("/cart")}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
