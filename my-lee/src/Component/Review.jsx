import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Review = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { items, shippingDetails, paymentMethod, upiId } = location.state || {}; // Added upiId destructuring

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">No order found</h2>
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => navigate("/cart")}
        >
          Go Back to Cart
        </button>
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const placeOrder = () => {
    const orderNumber = "ORD-" + Date.now();

    const newOrder = {
      orderNumber,
      date: new Date().toLocaleDateString(),
      items,
      total,
      status: "Shipped",
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );

    navigate("/confirm", {
      state: { orderNumber },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors"
            onClick={() => navigate("/payment", { state: { items, shippingDetails } })}
          >
            ← Back
          </button>
          <h2 className="text-3xl font-bold text-gray-900">Review Order</h2>
        </div>

        {/* Stepper */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex items-center min-w-[300px]">
            <div className="flex flex-col items-center gap-2 relative z-10 opacity-50">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
              <span className="text-sm font-medium text-blue-600">Shipping</span>
            </div>
            <div className="h-0.5 flex-1 bg-blue-600 mx-2 mb-6"></div>

            <div className="flex flex-col items-center gap-2 relative z-10 opacity-50">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
              <span className="text-sm font-medium text-blue-600">Payment</span>
            </div>
            <div className="h-0.5 flex-1 bg-blue-600 mx-2 mb-6"></div>

            <div className="flex flex-col items-center gap-2 relative z-10">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">3</div>
              <span className="text-sm font-semibold text-blue-600">Confirm</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Left: Review Details */}
          <div className="flex-1 w-full space-y-6">

            {/* Shipping Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Shipping Address</h3>
              <div className="text-gray-600 space-y-1">
                <p className="font-medium text-gray-900">{shippingDetails?.fullName}</p>
                <p>{shippingDetails?.address}</p>
                <p>{shippingDetails?.city}, {shippingDetails?.zip}</p>
                <p>{shippingDetails?.phone}</p>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Payment Method</h3>
              <p className="text-gray-700 font-medium">
                {paymentMethod === "card" ? "💳 Credit / Debit Card" :
                  paymentMethod === "upi" ? `📱 UPI (${upiId})` :
                    "🚚 Cash on Delivery"}
              </p>
            </div>

            {/* Items Review */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Items ({items.length})</h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                    </div>
                    <span className="font-medium text-gray-900">₹{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Order Summary & Place Order */}
          <div className="w-full lg:w-96 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Total Amount</h3>

            <div className="space-y-3 pb-6 border-b border-gray-100 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (8%)</span>
                <span>₹{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold text-gray-900 pt-6 mb-6">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>

            <button
              className="w-full py-4 px-6 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all active:scale-95 text-lg"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Review;
