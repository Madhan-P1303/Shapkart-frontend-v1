import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 61000 },
  { month: "Apr", revenue: 70000 },
  { month: "May", revenue: 83000 },
  { month: "Jun", revenue: 91000 },
];

const orderData = [
  { month: "Jan", orders: 45 },
  { month: "Feb", orders: 58 },
  { month: "Mar", orders: 72 },
  { month: "Apr", orders: 81 },
  { month: "May", orders: 94 },
  { month: "Jun", orders: 120 },
];

export default function SellerAnalytics() {
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = orderData.reduce((s, d) => s + d.orders, 0);
  const avgRevenue = Math.round(totalRevenue / revenueData.length);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">📈 Analytics Dashboard</h2>
          <p className="text-gray-500 text-sm">Insights into your business performance</p>
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer text-gray-600 shadow-sm">
          <option>Last 6 Months</option>
          <option>Last Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-2xl">💰</div>
          <div>
            <span className="text-gray-500 font-medium text-sm">Total Revenue</span>
            <h3 className="text-2xl font-bold text-gray-900 leading-none mt-1">₹{totalRevenue.toLocaleString()}</h3>
            <small className="text-green-600 font-bold text-xs mt-1 block">▲ +18.5% Growth</small>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">📦</div>
          <div>
            <span className="text-gray-500 font-medium text-sm">Total Orders</span>
            <h3 className="text-2xl font-bold text-gray-900 leading-none mt-1">{totalOrders}</h3>
            <small className="text-blue-600 font-bold text-xs mt-1 block">▲ +12% vs last period</small>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-all">
          <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-2xl">📊</div>
          <div>
            <span className="text-gray-500 font-medium text-sm">Avg Order Value</span>
            <h3 className="text-2xl font-bold text-gray-900 leading-none mt-1">₹{avgRevenue.toLocaleString()}</h3>
            <small className="text-gray-400 font-bold text-xs mt-1 block">Stable</small>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800">Monthly Revenue</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" tickMargin={10} axisLine={false} tickLine={false} fontSize={12} />
              <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} fontSize={12} tickFormatter={(val) => `₹${val / 1000}k`} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
              />
              <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: "#fff" }} activeDot={{ r: 6, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800">Monthly Orders</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={orderData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" tickMargin={10} axisLine={false} tickLine={false} fontSize={12} />
              <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} fontSize={12} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
