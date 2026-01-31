import { useState } from "react";

export default function AdminReports() {
  const [dateRange, setDateRange] = useState("month");

  const kpiData = [
    { label: "Total Revenue", value: "₹45,23,000", change: "+12.5%", color: "border-blue-500" },
    { label: "Total Orders", value: "1,245", change: "+8.2%", color: "border-green-500" },
    { label: "Avg. Order Value", value: "₹3,650", change: "-2.1%", color: "border-amber-500" },
    { label: "Returns Rate", value: "4.8%", change: "-0.5%", color: "border-indigo-500" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">📊 Analytics & Reports</h2>
          <p className="text-gray-500 text-sm mt-1">Deep dive into platform performance and financial health.</p>
        </div>
        <div className="flex gap-3">
          <select
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="week">Last 7 Days</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2">
            <span>📥</span> Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((k, i) => (
          <div key={i} className={`bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-t-4 ${k.color}`}>
            <div className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">{k.label}</div>
            <div className="text-2xl font-bold text-gray-900 mb-2">{k.value}</div>
            <div className={`text-sm font-semibold flex items-center gap-1 ${k.change.includes("+") ? "text-green-600" : "text-red-600"}`}>
              {k.change.includes("+") ? "▲" : "▼"} {k.change} vs last period
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[300px] flex flex-col">
          <h4 className="text-lg font-bold text-slate-800 mb-6">Revenue Trend</h4>
          <div className="flex-1 flex items-end justify-between px-2 gap-2 mt-4">
            {[40, 65, 55, 80, 70, 95, 85].map((h, i) => (
              <div key={i} className="w-full bg-blue-500 rounded-t opacity-90 hover:opacity-100 transition-opacity relative group" style={{ height: `${h}%` }}>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {h}%
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs font-medium text-gray-400 border-t border-gray-100 pt-3">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm min-h-[300px] flex flex-col items-center justify-center">
          <h4 className="text-lg font-bold text-slate-800 mb-6 w-full text-left">Sales by Category</h4>
          <div className="relative w-48 h-48 rounded-full" style={{ background: "conic-gradient(#3b82f6 0% 40%, #16a34a 40% 70%, #f59e0b 70% 90%, #ef4444 90% 100%)" }}>
            <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-slate-800">4.2k</span>
              <span className="text-xs text-gray-500 uppercase font-semibold">Total Sales</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="flex items-center gap-2 text-sm text-gray-600"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Electronics (40%)</div>
            <div className="flex items-center gap-2 text-sm text-gray-600"><span className="w-3 h-3 rounded-full bg-green-500"></span> Fashion (30%)</div>
            <div className="flex items-center gap-2 text-sm text-gray-600"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Home (20%)</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h4 className="font-bold text-gray-700">Recent Generated Reports</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white border-b border-gray-100">
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Report Name</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: "Monthly Sales Report - DEC 2025", date: "Jan 01, 2026", type: "PDF", status: "Ready" },
                { name: "Seller Performance Q4", date: "Jan 05, 2026", type: "CSV", status: "Ready" },
                { name: "Inventory Valuation", date: "Jan 10, 2026", type: "XLS", status: "Analyzing..." },
              ].map((r, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-gray-900">{r.name}</td>
                  <td className="py-4 px-6 text-sm text-gray-500">{r.date}</td>
                  <td className="py-4 px-6">
                    <span className="bg-gray-100 text-gray-600 border border-gray-200 py-1 px-2 rounded text-xs font-bold">{r.type}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${r.status === "Ready" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      className={`text-sm font-medium ${r.status === "Ready" ? "text-blue-600 hover:text-blue-800 hover:underline" : "text-gray-300 cursor-not-allowed"}`}
                      disabled={r.status !== "Ready"}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
