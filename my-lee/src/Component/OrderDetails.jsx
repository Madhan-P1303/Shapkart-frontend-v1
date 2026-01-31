import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function OrderDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Order not found</h2>
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => navigate("/orders")}
        >
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 py-12">
        <button
          className="group flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 transition-colors font-medium"
          onClick={() => navigate("/orders")}
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Orders
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Order Details</h2>
              <p className="text-sm text-gray-500 mt-1">Order ID: <span className="font-mono text-gray-700">{order.orderNumber}</span></p>
            </div>
            <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${order.status === "Delivered"
                ? "bg-green-100 text-green-700"
                : "bg-blue-100 text-blue-700"
              }`}>
              {order.status}
            </span>
          </div>

          <div className="p-8 space-y-8">
            <div>
              <h4 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Items Ordered</h4>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 sm:gap-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-gray-100 border border-gray-200"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 line-clamp-1">{item.name}</h4>
                      <div className="text-sm text-gray-500 mt-1">
                        Qty: {item.qty} × ₹{item.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="font-bold text-gray-900">
                      ₹{(item.price * item.qty).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Total Amount</span>
                <span className="font-bold text-xl text-gray-900">₹{order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
