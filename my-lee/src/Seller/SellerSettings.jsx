import { useEffect, useState } from "react";
import { toast } from 'react-hot-toast';

export default function SellerSettings() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [form, setForm] = useState({
    storeName: "",
    email: "",
    phone: "",
    bankName: "",
    accountNumber: "",
    ifscCode: "",
    notifications: true,
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const saved = JSON.parse(localStorage.getItem(`seller_settings_${user?.email}`)) || {};

    setForm({
      storeName: saved.storeName || user?.name || "My Store",
      email: saved.email || user?.email || "",
      phone: saved.phone || "",
      bankName: saved.bankName || "HDFC Bank",
      accountNumber: saved.accountNumber || "1234xxxx9012",
      ifscCode: saved.ifscCode || "HDFC0001234",
      notifications: saved.notifications ?? true,
    });
  }, []);

  const updateField = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const saveSettings = () => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    localStorage.setItem(`seller_settings_${user.email}`, JSON.stringify(form));
    toast.success("✅ Settings saved successfully!");
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">⚙ Settings</h2>
      </div>

      <div className="flex border-b border-gray-200 gap-8 mb-4">
        {["Profile", "Business", "Bank Details", "Payment Gateway", "Security"].map(tab => (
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

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 min-h-[400px]">
        {activeTab === "Profile" && (
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">🏪 Store Profile</h3>
            <div className="space-y-6 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Store Name</label>
                <input
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={form.storeName}
                  onChange={(e) => updateField("storeName", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input className="w-full px-4 py-2.5 rounded-lg border border-gray-300 bg-gray-50 text-gray-500" value={form.email} disabled />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>
              <div>
                <label className="flex items-center gap-3 cursor-pointer p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                    checked={form.notifications}
                    onChange={(e) => updateField("notifications", e.target.checked)}
                  />
                  <span className="text-gray-700 font-medium">Enable Email Notifications</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Business" && (
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">🏢 Business Details</h3>
            <p className="text-gray-500 mb-6 border-b border-gray-100 pb-4">Manage your GST and Business Address details here.</p>
            <div className="space-y-6 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">GSTIN</label>
                <input className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="29XXXXX1234A1Z5" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pickup Address</label>
                <textarea className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" rows="3" placeholder="Enter warehouse address"></textarea>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Bank Details" && (
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">🏦 Bank Account</h3>
            <p className="text-gray-500 mb-6 border-b border-gray-100 pb-4">For payouts and settlements</p>
            <div className="space-y-6 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bank Name</label>
                <input
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={form.bankName}
                  onChange={(e) => updateField("bankName", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Account Number</label>
                <input
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={form.accountNumber}
                  onChange={(e) => updateField("accountNumber", e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">IFSC Code</label>
                <input
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={form.ifscCode}
                  onChange={(e) => updateField("ifscCode", e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "Payment Gateway" && (
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-2">💳 Payment Gateways</h3>
            <p className="text-gray-500 mb-6 border-b border-gray-100 pb-4">Connect your customized payment providers for instant settlements.</p>

            <div className="space-y-6">
              <div className="border border-gray-200 rounded-xl p-5 flex items-center justify-between hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
                  <div>
                    <h4 className="font-bold text-gray-900">Stripe</h4>
                    <p className="text-sm text-gray-500">Global payments implementation</p>
                  </div>
                </div>
                <button
                  onClick={() => toast.success("Redirecting to Stripe Connect...")}
                  className="px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Connect
                </button>
              </div>

              <div className="border border-gray-200 rounded-xl p-5 flex items-center justify-between hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">R</div>
                  <div>
                    <h4 className="font-bold text-gray-900">Razorpay</h4>
                    <p className="text-sm text-gray-500">Best for Indian payments</p>
                  </div>
                </div>
                <button
                  onClick={() => toast.success("Redirecting to Razorpay Setup...")}
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Connect
                </button>
              </div>

              <div className="p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg border border-yellow-200">
                <strong>Note:</strong> Connecting a custom gateway will bypass ShopKart's default settlement cycle. Fees may vary.
              </div>
            </div>
          </div>
        )}

        {activeTab === "Security" && (
          <div className="animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">🔒 Security</h3>
            <div className="space-y-6 max-w-lg">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                <input className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" type="password" placeholder="********" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                <input className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all" type="password" placeholder="********" />
              </div>
              <button className="px-6 py-2.5 bg-red-500 text-white font-bold rounded-lg shadow hover:bg-red-600 transition-colors">Update Password</button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-end">
        <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all active:scale-95 flex items-center gap-2" onClick={saveSettings}>
          <span>💾</span> Save Changes
        </button>
      </div>
    </div>
  );
}
