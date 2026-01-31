import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserMenu from "./UserMenu";
import { toast } from "react-hot-toast";

export default function Profile() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    companyName: "",
    location: "",
    gst: "",
    category: "",
    profileImage: "",
  });

  const [isEditing, setIsEditing] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) {
      navigate("/signin");
      return;
    }

    setCurrentUser(user);

    setProfile({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      companyName: user.sellerInfo?.companyName || "",
      location: user.sellerInfo?.location || "",
      gst: user.sellerInfo?.gst || "",
      category: user.sellerInfo?.category || "",
      profileImage: user.profileImage || "",
    });

    setIsEditing(true);
  }, [navigate]);

  if (!currentUser) return null;

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file (JPG, PNG).");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const updatedUser = {
      ...currentUser,
      name: profile.name,
      phone: profile.phone,
      profileImage: profile.profileImage,
      profileCompleted: true,
      isNewUser: false,

      sellerInfo:
        currentUser.role === "SELLER"
          ? {
            companyName: profile.companyName,
            location: profile.location,
            gst: profile.gst,
            category: profile.category,
          }
          : null,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
    setIsEditing(false);

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    toast.success("Profile saved successfully!");

    if (updatedUser.role === "SELLER") {
      navigate("/profilehome");
    } else {
      navigate("/profilehome");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/profilehome")}
          >
            <span className="text-2xl">📦</span>
            <span className="font-bold text-xl text-blue-900 tracking-tight">ShopKart</span>
          </div>
          <UserMenu />
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">

          {/* SIDEBAR */}
          <div className="w-full md:w-1/3 flex flex-col gap-6">

            {/* PROFILE SUMMARY CARD */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col items-center text-center">
              <div className="relative mb-4 group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-50 shadow-inner">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-blue-100 flex items-center justify-center text-4xl text-blue-500 font-bold">
                      {profile.name ? profile.name.charAt(0).toUpperCase() : "U"}
                    </div>
                  )}
                </div>

                <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg cursor-pointer transition-transform transform hover:scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.414-1.414A1 1 0 0011.586 3H8.414a1 1 0 00-.707.293L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                </label>
                <input
                  type="file"
                  id="avatar-upload"
                  hidden
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>

              <h2 className="text-xl font-bold text-gray-900">{profile.name}</h2>
              <p className="text-gray-500 text-sm mb-4">{profile.email}</p>

              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 capitalize border border-blue-100">
                {currentUser.role.toLowerCase()}
              </div>
            </div>

            {/* SELLER QUICK ACCESS */}
            {currentUser.role === "SELLER" && (
              <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl shadow-lg p-6 text-white text-center">
                <h3 className="font-bold text-lg mb-2">Seller Dashboard</h3>
                <p className="text-blue-100 text-sm mb-6">Manage your products, orders, and analytics from one place.</p>
                <button
                  className="w-full py-3 bg-white text-blue-700 font-bold rounded-xl shadow-md hover:bg-gray-50 transition-all active:scale-95"
                  onClick={() => navigate("/seller/dashboard")}
                >
                  Go to Dashboard →
                </button>
              </div>
            )}
          </div>

          {/* MAIN FORM */}
          <div className="w-full md:w-2/3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="border-b border-gray-100 pb-6 mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Edit Profile</h3>
                <p className="text-gray-500 mt-1">Update your personal information and preferences.</p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name</label>
                    <input
                      name="name"
                      value={profile.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Phone</label>
                    <input
                      name="phone"
                      value={profile.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. +91 98765 43210"
                    />
                  </div>
                </div>

                {currentUser.role === "SELLER" && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 space-y-6 mt-6 animate-fadeIn">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <span className="text-lg">🏢</span> Business Details
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Company Name</label>
                        <input
                          name="companyName"
                          value={profile.companyName}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Location</label>
                        <input
                          name="location"
                          value={profile.location}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">GST Number</label>
                        <input
                          name="gst"
                          value={profile.gst}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Category</label>
                        <input
                          name="category"
                          value={profile.category}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white border border-gray-300 focus:border-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-6 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={handleSave}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
