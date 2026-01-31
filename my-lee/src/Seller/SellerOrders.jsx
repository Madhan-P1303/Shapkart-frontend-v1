import { useEffect, useState } from "react";
import OrderTracking from "../Component/OrderTracking";

export default function SellerOrders() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {

    const demoOrders = [
      { id: "ORD-29384", customer: "Rahul Verma", product: "Ultra Slim Laptop", qty: 1, amount: 75000, date: "2026-01-29", status: "Pending", payment: "Paid (Card)", fee: 6000 },
      { id: "ORD-29383", customer: "Anita Roy", product: "Bluetooth Speaker", qty: 2, amount: 6000, date: "2026-01-28", status: "Shipped", payment: "Pending (COD)", fee: 600 },
      { id: "ORD-29382", customer: "Vikram Singh", product: "Wireless Headphones", qty: 1, amount: 9000, date: "2026-01-28", status: "Delivered", payment: "Paid (UPI)", fee: 900 },
      { id: "ORD-29381", customer: "Meera Gupta", product: "Smart Watch Force", qty: 1, amount: 4500, date: "2026-01-27", status: "Cancelled", payment: "Refunded", fee: 0 },
      { id: "ORD-29380", customer: "Arjun Das", product: "Gaming Mouse", qty: 1, amount: 2500, date: "2026-01-26", status: "Pending", payment: "Paid (UPI)", fee: 250 },
    ];
    setOrders(demoOrders);
  }, []);

  const getFilteredOrders = () => {
    let filtered = orders;

    if (activeTab !== "All") {
      filtered = filtered.filter(o => o.status === activeTab);
    }

    if (search) {
      filtered = filtered.filter(o =>
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.customer.toLowerCase().includes(search.toLowerCase()) ||
        o.product.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending": return "bg-orange-100 text-orange-700";
      case "Shipped": return "bg-blue-100 text-blue-700";
      case "Delivered": return "bg-green-100 text-green-700";
      case "Cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">🧾 Orders</h2>
          <p className="text-gray-500 text-sm">Track and manage your customer orders</p>
        </div>
        <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm font-medium text-sm">
          Download Report
        </button>
      </div>


      <div className="flex border-b border-gray-200 gap-6">
        {["All", "Pending", "Shipped", "Delivered", "Cancelled"].map(tab => (
          <button
            key={tab}
            className={`pb-3 font-medium text-sm transition-colors border-b-2 ${activeTab === tab
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
              }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>


      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search by Order ID, Customer, or Product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-gray-600">
          <option>Sort by Date (Newest)</option>
          <option>Sort by Date (Oldest)</option>
          <option>Sort by Amount (High-Low)</option>
        </select>
      </div>


      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Order ID</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Customer</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Product</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Amount</th>
                <th className="text-left py-4 px-6 font-semibold text-red-500 text-sm uppercase tracking-wider">Platform Fee</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {getFilteredOrders().length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-500">
                    No orders found
                  </td>
                </tr>
              ) : (
                getFilteredOrders().map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedOrder(o)}>
                    <td className="py-4 px-6 font-medium text-gray-900">{o.id}</td>
                    <td className="py-4 px-6 text-gray-600">{o.date}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                          {o.customer[0]}
                        </div>
                        <span className="text-gray-900 font-medium">{o.customer}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      {o.product} <span className="text-gray-400 text-xs ml-1">x{o.qty}</span>
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-900">₹{o.amount.toLocaleString()}</td>
                    <td className="py-4 px-6 font-medium text-red-500">- ₹{o.fee.toLocaleString()}</td>

                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getStatusBadge(o.status)}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <button
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
                        onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}
                      >
                        Track Order
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>


      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 animate-fadeIn" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Order #{selectedOrder.id}</h3>
                <p className="text-gray-500 text-sm">Sold to {selectedOrder.customer}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
            </div>

            <OrderTracking order={selectedOrder} />

            <div className="bg-blue-50 rounded-lg p-4 mt-6 border border-blue-100 flex justify-between items-center">
              <div>
                <h4 className="text-sm font-bold text-blue-900">Net Payout</h4>
                <div className="flex items-center gap-2 mt-1">
                  <label className="text-xs text-blue-700">Transfer date:</label>
                  <input
                    type="date"
                    value={selectedOrder.date}
                    onChange={(e) => {
                      const newDate = e.target.value;
                      setSelectedOrder({ ...selectedOrder, date: newDate });
                      setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, date: newDate } : o));
                    }}
                    className="text-xs text-blue-700 bg-white border border-blue-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="text-xl font-bold text-green-700">
                ₹{(selectedOrder.amount - selectedOrder.fee).toLocaleString()}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
