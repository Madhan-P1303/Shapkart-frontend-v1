import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Confirm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderNumber } = location.state || {}; // Destructure correctly

  // Optional: Trigger confetti on mount
  useEffect(() => {
    // Confetti removed to avoid dependency issue
  }, []);

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const order = orders.find((o) => o.orderNumber === orderNumber);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Order not found</h2>
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => navigate("/cart")}
        >
          Go Back to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center p-4">

        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 sm:p-12 text-center border border-gray-100 relative overflow-hidden">

          {/* Success Animation Decoration */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-green-400"></div>

          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl text-green-600">✓</span>
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-500 mb-8">Thank you for your purchase. Your order has been placed successfully.</p>

          <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
            <p className="text-sm text-gray-500 uppercase tracking-wide font-bold mb-2">Order Number</p>
            <p className="text-2xl font-mono font-bold text-gray-900 tracking-wider">{order.orderNumber}</p>
          </div>

          <p className="flex items-center justify-center gap-2 text-blue-600 font-medium bg-blue-50 py-3 rounded-lg mb-8">
            <span>📦</span> Estimated Delivery: 3–5 Business Days
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              className="flex-1 py-3.5 px-6 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all active:scale-95"
              onClick={() => navigate("/orders")}
            >
              View My Orders
            </button>
            <button
              className="flex-1 py-3.5 px-6 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95"
              onClick={() => navigate("/profilehome")}
            >
              Continue Shopping
            </button>
          </div>

        </div>

      </main>
    </div>
  );
};

export default Confirm;
