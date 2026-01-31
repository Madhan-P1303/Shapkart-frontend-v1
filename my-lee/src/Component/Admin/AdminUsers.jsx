import { useState } from "react";

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const [users, setUsers] = useState([
    { id: "U1001", name: "Salih Shah", email: "salih@example.com", role: "User", status: "Active", ltv: 12500, riskScore: "Low", lastActive: "2 mins ago" },
    { id: "U1002", name: "Camiro Oracker", email: "camiro@example.com", role: "Seller", status: "Active", ltv: 45000, riskScore: "Low", lastActive: "1 day ago" },
    { id: "U1003", name: "James Anderson", email: "james@example.com", role: "Admin", status: "Active", ltv: 0, riskScore: "Safe", lastActive: "Just now" },
    { id: "U1004", name: "Spammer Bot", email: "bot@spam.com", role: "User", status: "Blocked", ltv: 0, riskScore: "Critical", lastActive: "5 days ago" },
    { id: "U1005", name: "Rahul Keep", email: "rahul@example.com", role: "User", status: "Dormant", ltv: 1200, riskScore: "Medium", lastActive: "30 days ago" },
  ]);

  const toggleStatus = (id) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, status: u.status === "Blocked" ? "Active" : "Blocked" } : u
    ));
  };

  const filteredUsers = users.filter(u =>
    (filter === "all" ? true : u.role.toLowerCase() === filter) &&
    (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">👥 User Directory</h2>
          <p className="text-gray-500 text-sm">Manage customers, sellers, and internal staff.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition-colors font-medium text-sm flex items-center gap-2">
          <span>+</span> Add Employee
        </button>
      </div>

      <div className="flex border-b border-gray-200 gap-6">
        {[
          { label: "All Users", value: "all" },
          { label: "Customers", value: "user" },
          { label: "Sellers", value: "seller" },
          { label: "Admins", value: "admin" }
        ].map(tab => (
          <button
            key={tab.value}
            className={`pb-3 font-medium text-sm transition-colors border-b-2 ${filter === tab.value
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
              }`}
            onClick={() => setFilter(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center">
        <div className="relative w-full md:w-96">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search by ID, Name or Email..."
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
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">User Profile</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Role</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Lifetime Value (LTV)</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Risk Score</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Last Active</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">{u.name}</span>
                      <span className="text-sm text-gray-500">{u.email}</span>
                      <span className="text-xs text-gray-400 font-mono mt-0.5">{u.id}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded text-xs font-semibold ${u.role === "Admin" ? "bg-slate-800 text-white" :
                        u.role === "Seller" ? "bg-violet-600 text-white" :
                          "bg-gray-200 text-gray-600"
                      }`}>
                      {u.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${u.status === "Active" ? "bg-green-100 text-green-700" :
                        u.status === "Blocked" ? "bg-red-100 text-red-700" :
                          "bg-orange-100 text-orange-700"
                      }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-gray-900">
                    ₹{u.ltv.toLocaleString()}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`font-semibold ${u.riskScore === "Critical" ? "text-red-600" :
                        u.riskScore === "Medium" ? "text-orange-600" :
                          "text-green-600"
                      }`}>
                      {u.riskScore}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-500">
                    {u.lastActive}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        className="px-3 py-1.5 border border-gray-200 rounded text-xs font-medium hover:bg-gray-100 transition-colors"
                        onClick={() => toggleStatus(u.id)}
                      >
                        {u.status === "Blocked" ? "Unblock" : "Block"}
                      </button>
                      <button className="px-3 py-1.5 border border-gray-200 rounded text-xs font-medium hover:bg-gray-100 transition-colors">
                        Details
                      </button>
                    </div>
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
