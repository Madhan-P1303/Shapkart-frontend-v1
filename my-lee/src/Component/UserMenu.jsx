import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function UserMenu() {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const menuRef = useRef(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("currentUser"));
        if (storedUser) {
            setUser(storedUser);
        }

        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate("/signin");
    };

    if (!user) return null;

    return (
        <div className="relative" ref={menuRef}>
            <button
                className="flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="User Menu"
            >
                <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200">
                    {user.profileImage ? (
                        <img src={user.profileImage} alt="User" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                        </div>
                    )}
                </div>
                <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-700">
                    <span>Hi, {user.name?.split(' ')[0]}</span>
                    <span className="text-xs text-gray-400">▼</span>
                </div>
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 transform origin-top-right transition-all">
                    <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/50">
                        <strong className="block text-gray-900 truncate">{user.name}</strong>
                        <small className="text-gray-500 capitalize">{user.role}</small>
                    </div>

                    <ul className="py-2">
                        <li onClick={() => { setIsOpen(false); navigate("/profile"); }} className="flex items-center gap-3 px-5 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">
                            <span className="text-lg">👤</span> My Profile
                        </li>
                        <li onClick={() => { setIsOpen(false); navigate("/wishlist"); }} className="flex items-center gap-3 px-5 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">
                            <span className="text-lg">❤️</span> Wishlist
                        </li>
                        <li onClick={() => { setIsOpen(false); navigate("/orders"); }} className="flex items-center gap-3 px-5 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">
                            <span className="text-lg">📦</span> My Orders
                        </li>
                        <li onClick={() => { setIsOpen(false); navigate("/settings"); }} className="flex items-center gap-3 px-5 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">
                            <span className="text-lg">⚙️</span> Account Settings
                        </li>
                        <div className="h-px bg-gray-100 my-2 mx-4"></div>
                        <li onClick={handleLogout} className="flex items-center gap-3 px-5 py-2.5 text-red-600 hover:bg-red-50 cursor-pointer transition-colors text-sm font-medium">
                            <span className="text-lg">🚪</span> Logout
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
}
