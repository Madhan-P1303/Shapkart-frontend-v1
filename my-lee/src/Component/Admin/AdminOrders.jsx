import { useState } from "react";
import OrderTracking from "../OrderTracking";

export default function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const orders = [
    { id: "O2201", user: "Ravi K", seller: "TechStore", amount: 1500, status: "Processing", sla: "2h left", date: "2026-01-28", commission: 150 },
    { id: "O2202", user: "Anita S", seller: "FashionHub", amount: 3200, status: "Delivered", sla: "Met", date: "2026-01-25", commission: 320 },
    { id: "O2203", user: "Kumar P", seller: "MobileWorld", amount: 2100, status: "Shipped", sla: "On Time", date: "2026-01-27", commission: 168 },
    { id: "O2204", user: "Rahul M", seller: "HomeNeeds", amount: 900, status: "Cancelled", sla: "-", date: "2026-01-26", commission: 0 },
    { id: "O2205", user: "Sneha G", seller: "TechStore", amount: 45000, status: "Processing", sla: "BREACHED (-4h)", date: "2026-01-28", commission: 3600 },
  ];

  const filteredOrders = orders.filter(o => o.id.includes(searchTerm) || o.user.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">🧾 Order Operations</h2>
        <p className="text-gray-500 text-sm">Track logistics performance and ensure SLA compliance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-extrabold text-blue-500 mb-1">15</div>
          <div className="text-xs uppercase font-semibold text-gray-500 tracking-wider">Processing</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-extrabold text-amber-500 mb-1">42</div>
          <div className="text-xs uppercase font-semibold text-gray-500 tracking-wider">Shipped</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-extrabold text-red-600 mb-1">3</div>
          <div className="text-xs uppercase font-semibold text-gray-500 tracking-wider">SLA Breached</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
          <div className="text-3xl font-extrabold text-green-600 mb-1">890</div>
          <div className="text-xs uppercase font-semibold text-gray-500 tracking-wider">Delivered (WTD)</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center">
        <div className="relative w-full md:w-96">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search Order ID, Tracking Number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Order Details</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Customer</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Seller</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Amount</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Commission</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">SLA Timer</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.map(o => (
                <tr key={o.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => setSelectedOrder(o)}>
                  <td className="py-4 px-6 font-semibold text-gray-900">#{o.id}</td>
                  <td className="py-4 px-6 text-gray-700">{o.user}</td>
                  <td className="py-4 px-6 text-gray-700">{o.seller}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900">₹{o.amount.toLocaleString()}</td>
                  <td className="py-4 px-6 text-green-600 font-medium">+ ₹{o.commission.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${o.status === "Delivered" ? "bg-green-100 text-green-700" :
                      o.status === "Cancelled" ? "bg-red-100 text-red-700" :
                        "bg-orange-100 text-orange-700"
                      }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`font-mono font-semibold ${o.sla.includes("BREACHED") ? "text-red-600" :
                      o.sla.includes("left") ? "text-orange-600" :
                        "text-green-600"
                      }`}>
                      {o.sla}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}
                      className="px-3 py-1.5 border border-gray-200 rounded text-xs font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                      Track
                    </button>
                  </td>
                </tr>
              ))}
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
                <p className="text-gray-500 text-sm">Sold by {selectedOrder.seller} • {selectedOrder.date}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
            </div>

            <OrderTracking order={selectedOrder} />

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
              <div>
                <label className="text-xs text-gray-500 uppercase font-bold">Shipping Address</label>
                <p className="text-sm text-gray-800 mt-1">
                  {selectedOrder.user}<br />
                  123, Green Park, Civil Lines,<br />
                  New Delhi, 110001
                </p>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase font-bold">Logistics Info</label>
                <p className="text-sm text-gray-800 mt-1">
                  Partner: <strong>FastTrack Logistics</strong><br />
                  AWB: <strong>FTL99887766</strong><br />
                  Warehouse: <strong>North Zone - Delhi</strong>
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-4 mt-4 border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-sm font-bold text-slate-800">Admin Payout Controls</h4>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">Auto-Scheduled</span>
              </div>
              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className="text-xs text-slate-500 font-medium">Scheduled Date</label>
                  <input type="date" className="w-full text-sm p-2 border border-slate-200 rounded mt-1" defaultValue="2026-02-01" />
                </div>
                <button className="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded hover:bg-slate-800 transition-colors shadow-sm">
                  Trigger Manual Payout
                </button>
                <button className="px-4 py-2 bg-white border border-red-200 text-red-600 text-sm font-bold rounded hover:bg-red-50 transition-colors">
                  Hold
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
