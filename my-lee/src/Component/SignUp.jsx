import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function SignUp() {
  const navigate = useNavigate();

  const [role, setRole] = useState("BUYER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [location, setLocation] = useState("");
  const [gst, setGst] = useState("");
  const [category, setCategory] = useState("");

  const handleCreateAccount = () => {
    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill all required fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find((u) => u.email === email);
    if (exists) {
      toast.error("Account already exists. Please sign in.");
      navigate("/signin");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role,
      phone: "",
      profileCompleted: false,
      isNewUser: true,
      createdAt: new Date().toISOString(),
      sellerInfo: role === "SELLER" ? { companyName, location, gst, category } : null,
      products: [],
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    toast.success("Account created successfully!");
    navigate("/profile");
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* LEFT: Branding */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 bg-indigo-900 p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <div className="text-4xl font-bold mb-6 flex items-center gap-3">
            <span className="text-5xl">📦</span> ShopKart
          </div>
          <h1 className="text-4xl font-bold mb-8">Join the Future of Commerce</h1>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-3xl">🛍</span>
              <div>
                <h3 className="font-bold text-xl">Buy from verified sellers</h3>
                <p className="text-indigo-200">Access thousands of premium products.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🚀</span>
              <div>
                <h3 className="font-bold text-xl">Start selling in minutes</h3>
                <p className="text-indigo-200">Setup your store and reach millions.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="text-3xl">🔒</span>
              <div>
                <h3 className="font-bold text-xl">Secure & trusted payments</h3>
                <p className="text-indigo-200">Your data and money are always safe.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-700 opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-600 opacity-30"></div>
      </div>

      {/* RIGHT: Sign Up Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 overflow-y-auto">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border border-gray-100 my-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
            <p className="text-gray-500 mt-2">Join ShopKart and start your journey</p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <input
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {/* Role Selection */}
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
              <span className="block text-sm font-semibold text-gray-700 mb-3">I want to:</span>
              <div className="flex gap-4">
                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${role === "BUYER" ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
                  <input type="radio" checked={role === "BUYER"} onChange={() => setRole("BUYER")} className="hidden" />
                  <span>🛒 Buy</span>
                </label>
                <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${role === "SELLER" ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
                  <input type="radio" checked={role === "SELLER"} onChange={() => setRole("SELLER")} className="hidden" />
                  <span>💼 Sell</span>
                </label>
              </div>
            </div>

            {/* Seller Fields */}
            {role === "SELLER" && (
              <div className="space-y-4 p-4 bg-blue-50 rounded-xl border border-blue-100 animate-fadeIn">
                <h4 className="font-semibold text-blue-800">Seller Details</h4>
                <input
                  className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:border-blue-500 outline-none"
                  placeholder="Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
                <input
                  className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:border-blue-500 outline-none"
                  placeholder="Business Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:border-blue-500 outline-none"
                    placeholder="GST Number"
                    value={gst}
                    onChange={(e) => setGst(e.target.value)}
                  />
                  <input
                    className="w-full px-4 py-2 rounded-lg border border-blue-200 focus:border-blue-500 outline-none"
                    placeholder="Product Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                </div>
              </div>
            )}

            <button
              onClick={handleCreateAccount}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 mt-4"
            >
              Create {role === "SELLER" ? "Seller" : "Buyer"} Account
            </button>
          </div>

          <div className="mt-8 text-center text-gray-600">
            Already have an account?
            <button
              onClick={() => navigate("/signin")}
              className="font-bold text-blue-600 hover:text-blue-700 ml-2"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
