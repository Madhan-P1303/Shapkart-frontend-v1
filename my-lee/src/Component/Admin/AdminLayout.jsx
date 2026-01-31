import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const admin = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    if (!admin || admin.role !== "ADMIN") {
      navigate("/signin");
    }
  }, [admin, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/signin");
  };

  if (!admin || admin.role !== "ADMIN") return null;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">

      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col shrink-0 transition-all duration-300">
        <div className="h-16 flex items-center px-5 border-b border-slate-800 text-xl font-bold text-white gap-2">
          🛒 ShopKart <span className="text-xs opacity-70">Admin</span>
        </div>

        <nav className="flex-1 py-5 overflow-y-auto">
          <div className="text-xs uppercase text-slate-500 px-5 py-2 font-semibold tracking-wider">Main</div>
          <NavLink to="/admin/dashboard" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">📊</span> Dashboard
          </NavLink>

          <div className="text-xs uppercase text-slate-500 px-5 py-2 font-semibold tracking-wider mt-4">Marketplace</div>
          <NavLink to="/admin/users" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">👥</span> Users
          </NavLink>
          <NavLink to="/admin/sellers" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">🧑‍💼</span> Sellers
          </NavLink>

          <div className="text-xs uppercase text-slate-500 px-5 py-2 font-semibold tracking-wider mt-4">Catalog & Ops</div>
          <NavLink to="/admin/products" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">📦</span> Products
          </NavLink>
          <NavLink to="/admin/orders" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">🧾</span> Orders
          </NavLink>
          <NavLink to="/admin/categories" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">🗂</span> Categories
          </NavLink>
          <NavLink to="/admin/logistics" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">🚚</span> Logistics
          </NavLink>
          <NavLink to="/admin/staff" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">👥</span> Staff
          </NavLink>

          <div className="text-xs uppercase text-slate-500 px-5 py-2 font-semibold tracking-wider mt-4">Insights</div>
          <NavLink to="/admin/reports" className={({ isActive }) => `flex items-center px-5 py-3 text-sm font-medium transition-all border-l-4 ${isActive ? "bg-slate-800 text-sky-400 border-sky-400" : "text-slate-400 border-transparent hover:bg-slate-800 hover:text-white"}`}>
            <span className="w-5 text-center mr-3">📈</span> Reports
          </NavLink>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">

        <header className="h-16 bg-white border-b border-gray-200 flex justify-between items-center px-8 shadow-sm z-10">
          <div className="relative w-96">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 bg-slate-50 text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
              placeholder="Search users, orders, product IDs..."
            />
          </div>

          <div className="flex items-center gap-5 relative">
            <button className="text-gray-400 text-xl hover:text-gray-600 relative">
              🔔 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
            </button>

            <div className="relative">
              <div
                className="flex items-center gap-3 cursor-pointer pl-4 border-l border-gray-200"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <div className="w-9 h-9 bg-blue-600 rounded-full text-white flex items-center justify-center font-bold shadow-md shadow-blue-200">
                  {admin?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800 leading-tight">{admin.name}</div>
                  <div className="text-xs text-gray-400">Super Admin</div>
                </div>
                <span className="text-xs text-gray-400">▼</span>
              </div>

              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                  <div className="px-4 py-3 border-b border-gray-100 mb-1">
                    <p className="text-sm font-bold text-gray-900">{admin.name}</p>
                    <p className="text-xs text-gray-500 truncate">{admin.email}</p>
                  </div>
                  <button
                    onClick={() => navigate('/profile')}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors flex items-center gap-2"
                  >
                    <span>👤</span> My Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <span>🚪</span> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
