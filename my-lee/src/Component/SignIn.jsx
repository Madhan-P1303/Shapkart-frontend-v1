import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-hot-toast';

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    if (email === "admin@shopkart.com" && password === "admin123") {
      const adminUser = {
        email,
        role: "ADMIN",
        name: "Super Admin",
        isNewUser: false,
        profileCompleted: true,
        lastLoginAt: new Date().toISOString(),
      };

      localStorage.setItem("currentUser", JSON.stringify(adminUser));
      toast.success("Welcome back Super Admin");
      navigate("/admin/dashboard");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      toast.error("Invalid credentials or role mismatch");
      return;
    }

    const loggedInUser = {
      ...user,
      isNewUser: false,
      lastLoginAt: new Date().toISOString(),
    };

    localStorage.setItem("currentUser", JSON.stringify(loggedInUser));
    toast.success(`Welcome back ${user.name}`);

    if (user.role === "ADMIN") {
      navigate("/admin/dashboard");
    } else if (user.role === "SELLER") {
      navigate("/seller/dashboard");
    } else if (user.role === "DELIVERY") {
      navigate("/delivery/dashboard");
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* LEFT: Brands Side */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 bg-blue-600 p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <div className="text-4xl font-bold mb-6 flex items-center gap-3">
            <span className="text-5xl">📦</span> ShopKart
          </div>
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">Shop Smarter, Not Harder.</h1>
          <p className="text-xl text-blue-100 mb-8">
            Discover amazing products, exclusive deals, and a seamless shopping experience — all in one place.
          </p>
          <ul className="space-y-4 text-lg">
            <li className="flex items-center gap-3"><span className="bg-blue-500 p-1 rounded-full text-white">✓</span> Trusted sellers</li>
            <li className="flex items-center gap-3"><span className="bg-blue-500 p-1 rounded-full text-white">✓</span> Secure payments</li>
            <li className="flex items-center gap-3"><span className="bg-blue-500 p-1 rounded-full text-white">✓</span> Fast delivery</li>
          </ul>
        </div>

        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-blue-500 opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-700 opacity-20"></div>
      </div>


      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-500 mt-2">Sign in to continue shopping</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <button
                  onClick={() => navigate("/forgotpassword")}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button
              onClick={handleSignIn}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Sign In
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Don&apos;t have an account?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="font-bold text-blue-600 hover:text-blue-700 ml-1"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
