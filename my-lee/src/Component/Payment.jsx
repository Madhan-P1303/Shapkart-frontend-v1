import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = location.state?.items || [];
  const shippingDetails = location.state?.shippingDetails;

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiId, setUpiId] = useState("");

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const handleCardChange = (e) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };


  if (items.length === 0) {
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


  const reviewOrder = () => {
    if (paymentMethod === "card") {
      if (!card.number || !card.name || !card.expiry || !card.cvv) {
        alert("Please fill all card details");
        return;
      }
    }

    if (paymentMethod === "upi") {
      if (!upiId || !upiId.includes("@")) {
        alert("Please enter a valid UPI ID (e.g., user@bank)");
        return;
      }
    }

    navigate("/review", {
      state: {
        items,
        shippingDetails,
        paymentMethod,
        upiId: paymentMethod === "upi" ? upiId : null,
      },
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
            onClick={() => navigate("/checkout", { state: { items, shippingDetails } })}
          >
            ← Back
          </button>
          <h2 className="text-3xl font-bold text-gray-900">Payment</h2>
        </div>

        {/* Stepper */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex items-center min-w-[300px]">
            <div className="flex flex-col items-center gap-2 relative z-10 opacity-50">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">✓</div>
              <span className="text-sm font-medium text-blue-600">Shipping</span>
            </div>
            <div className="h-0.5 flex-1 bg-blue-600 mx-2 mb-6"></div>

            <div className="flex flex-col items-center gap-2 relative z-10">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">2</div>
              <span className="text-sm font-semibold text-blue-600">Payment</span>
            </div>
            <div className="h-0.5 flex-1 bg-gray-200 mx-2 mb-6"></div>

            <div className="flex flex-col items-center gap-2 relative z-10 opacity-50">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-bold text-sm">3</div>
              <span className="text-sm font-medium text-gray-500">Confirm</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left: Payment Options */}
          <div className="flex-1 w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Choose Payment Method</h3>

            <div className="space-y-4">
              {/* Card */}
              <label className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-blue-500 bg-blue-50/10 ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                  />
                  <span className="font-semibold text-gray-900">💳 Credit / Debit Card</span>
                </div>

                {paymentMethod === "card" && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
                    <input
                      type="text"
                      name="number"
                      placeholder="Card Number"
                      value={card.number}
                      onChange={handleCardChange}
                      className="col-span-1 md:col-span-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 outline-none bg-white"
                    />
                    <input
                      type="text"
                      name="name"
                      placeholder="Name on card"
                      value={card.name}
                      onChange={handleCardChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 outline-none bg-white"
                    />
                    <div className="flex gap-4">
                      <input
                        type="text"
                        name="expiry"
                        placeholder="MM/YY"
                        value={card.expiry}
                        onChange={handleCardChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 outline-none bg-white"
                      />
                      <input
                        type="password"
                        name="cvv"
                        placeholder="CVV"
                        value={card.cvv}
                        onChange={handleCardChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 outline-none bg-white"
                      />
                    </div>
                  </div>
                )}
              </label>

              {/* UPI */}
              <label className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-blue-500 bg-blue-50/10 ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  <span className="font-semibold text-gray-900">📱 UPI (Google Pay, PhonePe, Paytm)</span>
                </div>

                {paymentMethod === "upi" && (
                  <div className="mt-4 pl-7">
                    <input
                      type="text"
                      placeholder="Enter UPI ID (e.g. madhan@okaxis)"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 outline-none bg-white"
                    />
                  </div>
                )}
              </label>

              {/* COD */}
              <label className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50/10 ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <span className="font-semibold text-gray-900">🚚 Cash on Delivery</span>
                </div>
              </label>

              <button
                className="w-full py-4 px-6 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all active:scale-95 text-lg mt-4"
                onClick={reviewOrder}
              >
                Review Order
              </button>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="w-full lg:w-96 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>

            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 line-clamp-1">{item.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                  </div>
                  <span className="font-medium text-gray-900">₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-100 text-sm">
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
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-100">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Payment;
