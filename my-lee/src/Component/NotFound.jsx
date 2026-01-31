import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="checkout-container empty">
      <h2>404 – Page Not Found</h2>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );
}
