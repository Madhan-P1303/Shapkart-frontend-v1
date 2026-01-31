import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserMenu from "./UserMenu";

export default function Settings() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const [preferences, setPreferences] = useState({
        emailNotif: true,
        wishlistAlert: true,
        orderStatus: true
    });

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("currentUser"));
        if (!storedUser) {
            navigate("/signin");
            return;
        }
        setUser(storedUser);

        const storedPrefs = JSON.parse(localStorage.getItem("userPreferences"));
        if (storedPrefs) {
            setPreferences(storedPrefs);
        }
    }, [navigate]);

    const togglePreference = (key) => {
        const newPrefs = { ...preferences, [key]: !preferences[key] };
        setPreferences(newPrefs);
        localStorage.setItem("userPreferences", JSON.stringify(newPrefs));
    };

    const deleteAccount = () => {
        if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
            localStorage.removeItem("currentUser");
            // Remove from users array logic would go here in a real backend
            alert("Account deleted.");
            navigate("/signup");
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50 pb-12 font-sans">
            {/* Navbar */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <span
                    onClick={() => navigate("/profilehome")}
                    className="flex items-center gap-2 cursor-pointer text-xl font-bold text-blue-600 tracking-tight"
                >
                    <span className="text-2xl">📦</span> ShopKart
                </span>
                <UserMenu />
            </header>

            <div className="max-w-4xl mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Profile Settings Card */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:col-span-2">
                        <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-4 mb-4">Profile Settings</h3>
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <div className="w-20 h-20 rounded-full border-2 border-gray-100 p-1 flex-shrink-0">
                                {user.profileImage ? (
                                    <img src={user.profileImage} alt="Profile" className="w-full h-full rounded-full object-cover" />
                                ) : (
                                    <div className="w-full h-full rounded-full bg-blue-50 flex items-center justify-center text-2xl text-blue-500 font-bold">
                                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 text-center sm:text-left">
                                <h4 className="text-xl font-bold text-gray-900">{user.name}</h4>
                                <p className="text-gray-500 text-sm mb-4">{user.email}</p>
                                <button
                                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm"
                                    onClick={() => navigate("/profile")}
                                >
                                    Edit Profile
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* Preferences Card */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-4 mb-4">Preferences</h3>
                        <div className="space-y-6">
                            {[
                                { key: 'emailNotif', label: '🔔 Email Notifications', desc: 'Receive offers and updates' },
                                { key: 'wishlistAlert', label: '❤️ Wishlist Alerts', desc: 'Notify when wishlist items drop price' },
                                { key: 'orderStatus', label: '📦 Order Status', desc: 'SMS updates for delivery' }
                            ].map((pref) => (
                                <div key={pref.key} className="flex items-center justify-between">
                                    <div>
                                        <span className="block font-medium text-gray-800 text-sm">{pref.label}</span>
                                        <small className="text-gray-500 text-xs">{pref.desc}</small>
                                    </div>
                                    <div
                                        className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${preferences[pref.key] ? 'bg-blue-600' : 'bg-gray-300'}`}
                                        onClick={() => togglePreference(pref.key)}
                                    >
                                        <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform ${preferences[pref.key] ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 px-4 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
                            Save Preferences
                        </button>
                    </section>

                    {/* Danger Zone Card */}
                    <section className="bg-white rounded-2xl shadow-sm border border-red-100 p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                        <h3 className="text-lg font-semibold text-red-600 border-b border-red-50 pb-4 mb-4">Danger Zone</h3>
                        <p className="text-gray-600 text-sm mb-6">Once you delete your account, there is no going back. Please be certain.</p>
                        <div className="flex justify-end">
                            <button
                                className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition-all"
                                onClick={deleteAccount}
                            >
                                🗑 Delete Account
                            </button>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
