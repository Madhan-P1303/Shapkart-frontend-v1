import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { downloadInvoice } from "../Utils/InvoiceUtil";

const Orders = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const filteredOrders = orders.filter((order) => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return order.status === "Shipped";
    if (activeTab === "delivered") return order.status === "Delivered";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Header & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-6">
          <h2 className="text-3xl font-bold text-gray-900">My Orders</h2>

          <div className="flex p-1 bg-white border border-gray-200 rounded-xl shadow-sm">
            {['all', 'active', 'delivered'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all capitalize ${activeTab === tab
                  ? "bg-gray-900 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
              >
                {tab === 'all' ? 'All Orders' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-300">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No orders found</h3>
              <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
              <button
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                onClick={() => navigate("/profilehome")}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row gap-6">

                  {/* Left: Order Info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-bold text-lg text-gray-900">{order.orderNumber}</h4>
                      <span className="text-sm text-gray-500 bg-gray-50 px-2 py-1 rounded-md border border-gray-100">{order.date}</span>
                    </div>

                    <div className="flex -space-x-3 overflow-hidden py-2">
                      {order.items.slice(0, 3).map((item, i) => (
                        <img
                          key={i}
                          src={item.image}
                          alt={item.name}
                          className="inline-block h-12 w-12 rounded-full ring-2 ring-white object-cover bg-gray-100"
                        />
                      ))}
                      {order.items.length > 3 && (
                        <div className="h-12 w-12 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{order.items.length} item(s)</span>
                      <span className="h-4 w-px bg-gray-300"></span>
                      <span className="font-bold text-gray-900 text-lg">₹{order.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Right: Status & Action */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 min-w-[140px]">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                      }`}>
                      {order.status === "Delivered" ? "✓ Delivered" : "🚚 Shipped"}
                    </span>

                    <div className="flex gap-2">
                      <button
                        className="bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-xs px-3 py-1 rounded shadow-sm flex items-center gap-1 transition-colors"
                        onClick={() => {
                          const invoiceData = {
                            id: order.orderNumber,
                            date: order.date,
                            billTo: { name: "You", address: "Your delivery address", email: "user@example.com" },
                            shipTo: { name: "You", address: "Your delivery address" },
                            items: order.items.map(item => ({
                              name: item.name,
                              price: item.price || 0,
                              quantity: 1, // Assuming 1 for simplicity if not in data
                              total: item.price || 0
                            })),
                            subtotal: order.total * 0.9, // Mock subtotal
                            tax: order.total * 0.1, // Mock tax
                            total: order.total
                          };
                          downloadInvoice(invoiceData);
                        }}
                      >
                        📄 Invoice
                      </button>
                      <button
                        className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1 group"
                        onClick={() => navigate("/order-details", { state: { order } })}
                      >
                        View Details
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Orders;
