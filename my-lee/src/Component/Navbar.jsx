import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import UserMenu from "./UserMenu";
import { categories, categoryRoutes } from "./CategoryData";

export default function Navbar() {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef(null);

    // Filter suggestions when query changes
    useEffect(() => {
        if (query.trim()) {
            const matches = categories.filter(cat =>
                cat.toLowerCase().startsWith(query.toLowerCase()) && cat !== "All"
            );
            setSuggestions(matches);
            setShowSuggestions(matches.length > 0);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [query]);

    // Close suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSearch = (searchTerm) => {
        const term = searchTerm || query;
        if (!term.trim()) return;

        const categoryMatch = Object.keys(categoryRoutes).find(
            (key) => key.toLowerCase() === term.toLowerCase()
        );

        if (categoryMatch) {
            navigate(categoryRoutes[categoryMatch]);
        } else {
            navigate(`/profilehome?search=${encodeURIComponent(term)}`);
        }
        setShowSuggestions(false);
        setQuery(""); // Clear search after navigation if desired, or keep it
    };

    return (
        <header className="h-20 bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
                {/* Logo */}
                <div
                    className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
                    onClick={() => navigate("/profilehome")}
                >
                    <span className="text-2xl transition-transform group-hover:scale-110">📦</span>
                    <span className="text-xl font-bold text-blue-600 tracking-tight">ShopKart</span>
                </div>

                {/* Search Bar - Hidden on mobile, flexible on desktop */}
                <div className="hidden md:block flex-1 max-w-lg mx-8" ref={searchRef}>
                    <div className="relative">
                        <input
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all"
                            placeholder="Search for products, brands and more..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => query.trim() && setSuggestions(categories.filter(cat => cat.toLowerCase().startsWith(query.toLowerCase()) && cat !== "All")) && setShowSuggestions(true)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>

                        {/* Suggestions Dropdown */}
                        {showSuggestions && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                {suggestions.map((cat, index) => (
                                    <div
                                        key={index}
                                        className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center gap-3 text-sm text-gray-700 transition-colors"
                                        onClick={() => {
                                            setQuery(cat);
                                            handleSearch(cat);
                                        }}
                                    >
                                        <span className="text-gray-400">🔍</span>
                                        <span>{cat}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* User Actions */}
                <div className="flex-shrink-0 flex items-center gap-4">
                    <UserMenu />
                </div>
            </div>
        </header>
    );
}
