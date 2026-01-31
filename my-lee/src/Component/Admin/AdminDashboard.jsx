import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import useRealtimeMock from "../../Hooks/useRealtimeMock";

const initialRevenueData = [
  { day: "Mon", revenue: 45000 },
  { day: "Tue", revenue: 52000 },
  { day: "Wed", revenue: 49000 },
  { day: "Thu", revenue: 62000 },
  { day: "Fri", revenue: 58000 },
  { day: "Sat", revenue: 71000 },
  { day: "Sun", revenue: 84000 },
];

export default function AdminDashboard() {
  const { activeUsers, ordersPerMinute, revenueToday, liveStream } = useRealtimeMock();

  return (
    <div className="flex flex-col gap-6">

      <div className="bg-slate-900 text-slate-400 px-6 py-3 text-sm flex flex-col md:flex-row justify-between rounded-xl shadow-lg border border-slate-800">
        <div className="flex items-center gap-2" title="Users currently online">🔴 Live Active Users: <strong className="text-sky-400">{activeUsers}</strong></div>
        <div className="hidden md:block text-slate-700">|</div>
        <div className="flex items-center gap-2">⚡ Orders/Min: <strong className="text-sky-400">{ordersPerMinute}</strong></div>
        <div className="hidden md:block text-slate-700">|</div>
        <div className="flex items-center gap-2">🏦 Revenue Today: <strong className="text-green-500">₹{revenueToday.toLocaleString()}</strong></div>
        <div className="hidden md:block text-slate-700">|</div>
        <div className="flex items-center gap-2">🕒 Sys Time: {new Date().toLocaleTimeString()}</div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <div className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">Total Revenue (Monthly)</div>
          <div className="text-3xl font-extrabold text-slate-900 mb-1">₹28.5L</div>
          <div className="text-sm font-semibold flex items-center gap-1 text-green-600">▲ 15% vs last month</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <div className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">Active Sellers</div>
          <div className="text-3xl font-extrabold text-slate-900 mb-1">1,200</div>
          <div className="text-sm font-semibold flex items-center gap-1 text-green-600">▲ 5% new onboarded</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <div className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">Pending KYC</div>
          <div className="text-3xl font-extrabold text-orange-600 mb-1">42</div>
          <div className="text-sm font-semibold flex items-center gap-1 text-orange-600">Requires Attention</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
          <div className="text-xs uppercase font-bold text-gray-500 tracking-wider mb-2">Return Rate</div>
          <div className="text-3xl font-extrabold text-red-600 mb-1">8.2%</div>
          <div className="text-sm font-semibold flex items-center gap-1 text-red-600">▼ 2% (Improving)</div>
        </div>
      </div>


      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="bg-red-50 px-6 py-4 border-b border-red-100 flex justify-between items-center text-red-700">
          <span className="font-bold flex items-center gap-2">🚨 Critical Alerts (3)</span>
          <button className="text-xs bg-white border border-red-200 px-3 py-1 rounded-md font-semibold hover:bg-red-50 transition-colors">View All</button>
        </div>
        <div className="divide-y divide-gray-50">
          <div className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
            <div className="text-sm text-gray-700">
              <strong className="text-gray-900">Potential Fraud Detected:</strong> Seller "GadgetWorld" has 15 customer complaints in 1 hour.
            </div>
            <button className="text-xs px-3 py-1.5 border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition-colors">Investigate</button>
          </div>
          <div className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
            <div className="text-sm text-gray-700">
              <strong className="text-gray-900">Courier Delay:</strong> "Delhivery" API latency is high (2000ms). SLA breach risk.
            </div>
            <button className="text-xs px-3 py-1.5 border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition-colors">Check Status</button>
          </div>
          <div className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
            <div className="text-sm text-gray-700">
              <strong className="text-gray-900">KYC Mismatch:</strong> 5 New Sellers uploaded blurry Pan Cards.
            </div>
            <button className="text-xs px-3 py-1.5 border border-gray-200 rounded text-gray-600 hover:bg-gray-100 transition-colors">Review</button>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-base font-bold text-gray-500 uppercase tracking-wider mb-6">Weekly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={initialRevenueData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} fontSize={12} stroke="#94a3b8" />
              <YAxis axisLine={false} tickLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col h-[400px]">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">📡 Live Order Stream <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span></h3>
          <div className="flex-1 overflow-hidden relative">
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none z-10"></div>
            <div className="h-full overflow-y-auto pr-2 space-y-3">
              {liveStream.length === 0 ? (
                <div className="text-center text-gray-400 py-10 italic">Waiting for orders...</div>
              ) : (
                liveStream.map((feed) => (
                  <div key={feed.id} className="flex gap-3 text-sm pb-3 border-b border-dashed border-gray-100 animate-slideInRight">
                    <div className="text-xs text-gray-400 whitespace-nowrap pt-1">Just now</div>
                    <div>
                      <span className="font-bold text-slate-800">{feed.user}</span> bought <span className="font-medium text-blue-600">{feed.item}</span> for <span className="font-bold text-green-600">₹{feed.amount.toLocaleString()}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
