import { useState } from "react";

export default function AdminSellers() {
  const [activeTab, setActiveTab] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");

  const [sellers, setSellers] = useState([
    { id: "S101", store: "TechWorld", owner: "Ramesh G", kyc: "Verified", rating: 4.8, orders: 1240, status: "Active", trustScore: 92 },
    { id: "S102", store: "FashionHub", owner: "Sarah J", kyc: "Verified", rating: 3.5, orders: 85, status: "Active", trustScore: 65 },
    { id: "S103", store: "GadgetZone", owner: "Vikram S", kyc: "Pending", rating: 0, orders: 0, status: "Pending", trustScore: 50 },
    { id: "S104", store: "FakeStore99", owner: "Anon", kyc: "Rejected", rating: 0, orders: 0, status: "Blocked", trustScore: 10 },
  ]);

  const handleAction = (id, action) => {
    setSellers(prev => prev.map(s => {
      if (s.id === id) {
        if (action === "approve") return { ...s, status: "Active", kyc: "Verified", trustScore: 80 };
        if (action === "reject") return { ...s, status: "Blocked", kyc: "Rejected", trustScore: 10 };
        if (action === "block") return { ...s, status: "Blocked" };
        if (action === "activate") return { ...s, status: "Active" };
      }
      return s;
    }));
  };

  const filteredSellers = sellers.filter(s =>
    (activeTab === "all" ? true : s.status.toLowerCase() === activeTab) &&
    (s.store.toLowerCase().includes(searchTerm.toLowerCase()) || s.owner.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">🧑‍💼 Seller Management</h2>
          <p className="text-gray-500 text-sm">Monitor seller performance, approve onboarding requests, and manage risk.</p>
        </div>
      </div>

      <div className="flex border-b border-gray-200 gap-6">
        {[
          { label: "Active Sellers", value: "active" },
          { label: "Onboarding Requests", value: "pending", count: 1 },
          { label: "Blocked / Risky", value: "blocked" },
          { label: "All Records", value: "all" }
        ].map(tab => (
          <button
            key={tab.value}
            className={`pb-3 font-medium text-sm transition-colors border-b-2 flex items-center gap-2 ${activeTab === tab.value
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
              }`}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${activeTab === tab.value ? "bg-blue-100 text-blue-700" : "bg-red-500 text-white"
                }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center">
        <div className="relative w-full md:w-96">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search by Store Name or Owner ID..."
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
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Store Details</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">KYC Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Performance</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Trust Score</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSellers.map(seller => (
                <tr key={seller.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 text-base">{seller.store}</span>
                      <span className="text-sm text-gray-500">Owner: {seller.owner}</span>
                      <span className="text-xs text-gray-400 font-mono mt-0.5">ID: {seller.id}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${seller.kyc === "Verified" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                      }`}>
                      {seller.kyc}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-gray-900 flex items-center gap-1">⭐ {seller.rating} <span className="text-gray-400 font-normal">/ 5.0</span></span>
                      <span className="text-xs text-gray-500">{seller.orders} Orders</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="w-24 bg-gray-200 rounded-full h-1.5 overflow-hidden mb-1">
                      <div
                        className={`h-full rounded-full ${seller.trustScore > 80 ? "bg-green-500" : seller.trustScore > 50 ? "bg-amber-500" : "bg-red-500"}`}
                        style={{ width: `${seller.trustScore}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{seller.trustScore}/100</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${seller.status === "Active" ? "bg-green-100 text-green-700" :
                        seller.status === "Pending" ? "bg-orange-100 text-orange-700" :
                          "bg-red-100 text-red-700"
                      }`}>
                      {seller.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      {seller.status === "Pending" ? (
                        <>
                          <button className="px-3 py-1.5 bg-green-500 text-white rounded text-xs font-medium hover:bg-green-600 transition-colors shadow-sm" onClick={() => handleAction(seller.id, "approve")}>Approve</button>
                          <button className="px-3 py-1.5 bg-red-500 text-white rounded text-xs font-medium hover:bg-red-600 transition-colors shadow-sm" onClick={() => handleAction(seller.id, "reject")}>Reject</button>
                        </>
                      ) : seller.status === "Active" ? (
                        <button className="px-3 py-1.5 border border-red-200 text-red-600 rounded text-xs font-medium hover:bg-red-50 transition-colors" onClick={() => handleAction(seller.id, "block")}>Block</button>
                      ) : (
                        <button className="px-3 py-1.5 border border-green-200 text-green-600 rounded text-xs font-medium hover:bg-green-50 transition-colors" onClick={() => handleAction(seller.id, "activate")}>Unblock</button>
                      )}
                      <button className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded text-xs font-medium hover:bg-gray-100 transition-colors">Log</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSellers.length === 0 && (
                <tr><td colSpan="6" className="text-center py-10 text-gray-500 italic">No sellers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
