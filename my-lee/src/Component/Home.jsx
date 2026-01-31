import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [role, setRole] = useState("buyer");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4 font-sans text-gray-900">

      <div className="w-full max-w-sm text-center">
        <div className="flex justify-center items-center gap-2 mb-8 text-blue-600">
          <span className="text-3xl">🛒</span>
          <span className="text-2xl font-bold tracking-tight">ShopKart</span>
        </div>

        <h2 className="text-2xl font-bold mb-2">Welcome to ShopKart</h2>
        <p className="text-gray-500 mb-8">Your one-stop shop for everything. Get started now.</p>

        <button
          className="w-full py-3 mb-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-md transition-colors"
          onClick={() => navigate("/signin", { state: { role } })}
        >
          Sign In
        </button>

        <button
          className="w-full py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-full transition-colors"
          onClick={() => navigate("/signup", { state: { role } })}
        >
          Sign Up
        </button>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">OR</span>
          </div>
        </div>

        <button className="w-full py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-full flex items-center justify-center gap-3 transition-colors">
          <img
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        <div className="mt-8">
          <p className="text-sm text-gray-500 mb-4">I am a</p>

          <div className="flex justify-center gap-8">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                checked={role === "buyer"}
                onChange={() => setRole("buyer")}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span className={`text-sm font-medium ${role === 'buyer' ? 'text-gray-900' : 'text-gray-600'} group-hover:text-blue-600`}>Buyer</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                checked={role === "seller"}
                onChange={() => setRole("seller")}
                className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span className={`text-sm font-medium ${role === 'seller' ? 'text-gray-900' : 'text-gray-600'} group-hover:text-blue-600`}>Seller</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
