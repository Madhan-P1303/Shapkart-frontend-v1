import { useState } from "react";

export default function AdminProducts() {
  const [activeTab, setActiveTab] = useState("pending");

  const [products, setProducts] = useState([
    { id: "P101", name: "Nike Air Jordan Copy", seller: "ShoeKing", price: 1200, category: "Shoes", status: "Pending", aiFlag: "Counterfeit Suspected (98%)", image: "https://via.placeholder.com/60" },
    { id: "P102", name: "iPhone 15 Pro Max", seller: "MobileCity", price: 159000, category: "Electronics", status: "Approved", aiFlag: null, image: "https://via.placeholder.com/60" },
    { id: "P103", name: "Herbal Slimming Tea", seller: "FitLife", price: 450, category: "Health", status: "Pending", aiFlag: "Misleading Health Claims", image: "https://via.placeholder.com/60" },
    { id: "P104", name: "Sony Headphones", seller: "AudioTech", price: 2999, category: "Audio", status: "Pending", aiFlag: null, image: "https://via.placeholder.com/60" },
  ]);

  const handleAction = (id, action) => {
    setProducts(prev => prev.map(p =>
      p.id === id ? { ...p, status: action === "approve" ? "Approved" : "Rejected" } : p
    ));
  };

  const filteredProducts = products.filter(p =>
    activeTab === "all" ? true : p.status.toLowerCase() === activeTab
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">📦 Catalog Moderation</h2>
        <p className="text-gray-500 text-sm">Review product submissions and handle copyright/compliance issues.</p>
      </div>

      <div className="flex border-b border-gray-200 gap-6">
        {[
          { label: "Needs Review", value: "pending", count: products.filter(p => p.status === "Pending").length },
          { label: "Live Catalog", value: "approved" },
          { label: "Rejected", value: "rejected" },
          { label: "All Products", value: "all" }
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
            {tab.count !== undefined && tab.count > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${activeTab === tab.value ? "bg-red-500 text-white" : "bg-gray-200 text-gray-600"
                }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {filteredProducts.map(p => (
          <div key={p.id} className="flex gap-4 p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
            <img src={p.image} alt="Product" className="w-16 h-16 rounded-lg object-cover bg-gray-100 border border-gray-200" />

            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-base font-semibold text-gray-900">{p.name}</h4>
                <div className="text-xs text-gray-400 font-mono">ID: {p.id}</div>
              </div>

              <div className="text-sm text-gray-500 mb-2">
                Seller: <strong className="text-gray-800">{p.seller}</strong> • Category: {p.category} • Price: <span className="text-gray-900 font-medium">₹{p.price.toLocaleString()}</span>
              </div>

              {p.aiFlag && (
                <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-700 px-2 py-1 rounded border border-red-100 text-xs font-semibold">
                  ⚠️ AI Alert: {p.aiFlag}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 items-end min-w-[120px]">
              {p.status === "Pending" ? (
                <>
                  <button className="w-full px-3 py-1.5 bg-green-500 text-white rounded text-xs font-medium hover:bg-green-600 transition-colors shadow-sm" onClick={() => handleAction(p.id, "approve")}>Approve</button>
                  <button className="w-full px-3 py-1.5 bg-red-500 text-white rounded text-xs font-medium hover:bg-red-600 transition-colors shadow-sm" onClick={() => handleAction(p.id, "reject")}>Reject</button>
                </>
              ) : (
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${p.status === "Approved" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                  {p.status}
                </span>
              )}
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="p-8 text-center text-gray-400 italic">No products found in this tab.</div>
        )}
      </div>
    </div>
  );
}
