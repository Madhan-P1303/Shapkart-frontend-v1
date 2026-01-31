import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useRealtimeMock from "../Hooks/useRealtimeMock";

export default function SellerDashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [sellerName, setSellerName] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) {
      setSellerName(user.name);
      const storedProducts = JSON.parse(localStorage.getItem(`products_${user.email}`)) || [];
      setProducts(storedProducts);
    }
  }, []);

  /* Realtime Data Hook */
  const { activeUsers, revenueToday } = useRealtimeMock();

  /* Fallback to local data logic, but overriding revenue with realtime for effect */
  const totalOrders = products.reduce((s, p) => s + (p.orders || 0), 0) + 12;
  const revenue = revenueToday || (products.reduce((s, p) => s + p.price * (p.orders || 0), 0) + 25000); // Use realtime revenue if available
  const pendingOrders = 5;
  const lowStockCount = products.filter(p => (p.stock || 20) < 5).length + 2;

  return (
    <div className="flex flex-col gap-8">


      <div className="flex justify-between items-center bg-blue-50 px-6 py-3 rounded-xl border border-blue-100">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
          <span className="font-semibold text-blue-800 text-sm">Live Store Traffic: <strong className="text-lg ml-1">{activeUsers}</strong> visitors</span>
        </div>
        <div className="text-xs font-bold text-blue-600 bg-white px-3 py-1 rounded-full shadow-sm">REAL-TIME</div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-2">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">📦</div>
          <div>
            <span className="text-gray-500 text-sm font-medium">Today's Orders</span>
            <h3 className="text-2xl font-bold text-gray-900">{pendingOrders}</h3>
            <small className="text-green-600 text-xs font-semibold">+2 from yesterday</small>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-2xl">💰</div>
          <div>
            <span className="text-gray-500 text-sm font-medium">Total Revenue</span>
            <h3 className="text-2xl font-bold text-gray-900">₹{revenue.toLocaleString()}</h3>
            <small className="text-green-600 text-xs font-semibold">+15% this month</small>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-2xl">⏳</div>
          <div>
            <span className="text-gray-500 text-sm font-medium">Pending Orders</span>
            <h3 className="text-2xl font-bold text-gray-900">12</h3>
            <small className="text-orange-600 text-xs font-semibold">Action required</small>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-2xl">📉</div>
          <div>
            <span className="text-gray-500 text-sm font-medium">Low Stock</span>
            <h3 className="text-2xl font-bold text-gray-900">{lowStockCount}</h3>
            <small className="text-red-500 text-xs font-semibold">Restock needed</small>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">


        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-lg text-gray-800">Sales Overview</h4>
            <select className="border border-gray-200 rounded-lg px-3 py-1 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:bg-gray-50 bg-white cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-around pb-2 border-b border-gray-100 relative">

            {[40, 70, 50, 90, 60, 80, 45].map((h, i) => (
              <div key={i} className="group relative w-full mx-2 flex flex-col justify-end items-center h-full">
                <div
                  className="w-full max-w-[40px] bg-blue-500 hover:bg-blue-600 rounded-t-lg transition-all duration-500 relative"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    {h}% Sales
                  </div>
                </div>
                <span className="text-xs text-gray-400 mt-2">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
              </div>
            ))}
          </div>
        </div>



        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h4 className="font-bold text-lg text-gray-800 mb-6 flex items-center gap-2">
            <span>⚠️</span> Alerts & Notifications
          </h4>
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg">📦</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">Low Stock: Wireless Headphones</p>
                <small className="text-red-500 font-medium">Only 2 units left</small>
              </div>
              <button className="px-3 py-1 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">Restock</button>
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <span className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-lg">🚚</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">Shipping Delay</p>
                <small className="text-gray-500">Order #1024 is delayed</small>
              </div>
              <button className="px-3 py-1 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">View</button>
            </div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <span className="w-10 h-10 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center text-lg">⭐</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-800">New Review</p>
                <small className="text-green-600 font-medium">5-star rating received!</small>
              </div>
              <button className="px-3 py-1 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">Reply</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
