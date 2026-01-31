import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function DeliveryLayout() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!currentUser || currentUser.role !== "DELIVERY") {
            navigate("/signin");
        } else {
            setUser(currentUser);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate("/signin");
    };

    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive
            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
            : "text-slate-400 hover:bg-slate-800 hover:text-white"
        }`;

    return (
        <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">

            <aside className="w-72 bg-slate-900 text-white flex flex-col p-6 shrink-0 transition-all duration-300">
                <div className="text-2xl font-bold mb-10 flex items-center gap-3 text-white tracking-tight">
                    <span className="text-3xl">🚚</span>
                    <div>
                        ShopKart <span className="bg-amber-600 text-xs px-2 py-0.5 rounded ml-1 align-middle">Partner</span>
                    </div>
                </div>

                <nav className="flex flex-col gap-2 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    <NavLink to="/delivery/dashboard" className={navLinkClass}>
                        <span>📊</span> Dashboard
                    </NavLink>
                    <NavLink to="/delivery/settings" className={navLinkClass}>
                        <span>⚙</span> Settings
                    </NavLink>
                </nav>

                <div className="pt-6 border-t border-slate-800 mt-4">
                    <button
                        className="w-full bg-slate-800 text-slate-300 py-3 px-4 rounded-xl hover:bg-slate-700 hover:text-white transition-all flex items-center justify-center gap-2 font-medium"
                        onClick={() => navigate("/profile")}
                    >
                        <span>⬅</span> Back to Profile
                    </button>
                </div>
            </aside>


            <div className="flex-1 flex flex-col min-w-0">

                <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
                    <h3 className="text-xl font-bold text-gray-800">
                        Welcome, <span className="text-blue-600">{user?.name || "Partner"}</span>
                    </h3>

                    <div className="flex items-center gap-6 relative">
                        <button className="relative text-gray-400 hover:text-blue-600 transition-colors">
                            <span className="text-xl">🔔</span>
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="h-8 w-px bg-gray-200"></div>

                        <div className="relative">
                            <div
                                className="flex items-center gap-3 cursor-pointer"
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full text-white flex items-center justify-center font-bold text-lg shadow-md border-2 border-white ring-2 ring-gray-100">
                                    {user?.name?.charAt(0).toUpperCase() || "D"}
                                </div>
                                <span className="text-gray-400 text-xs">▼</span>
                            </div>

                            {isProfileOpen && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                                    <div className="px-4 py-3 border-b border-gray-100 mb-1">
                                        <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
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


                <main className="flex-1 overflow-y-auto p-8 bg-gray-50 scroll-smooth">
                    <div className="max-w-7xl mx-auto animate-fadeIn">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
