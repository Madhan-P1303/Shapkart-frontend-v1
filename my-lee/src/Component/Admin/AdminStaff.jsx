import React, { useState } from "react";

export default function AdminStaff() {
    const [activeTab, setActiveTab] = useState("All");
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");

    const [staff, setStaff] = useState([
        { id: 1, name: "Ramesh Kumar", role: "Warehouse Manager", location: "Mumbai Hub", contact: "+91 98765 00001", status: "Active", state: "Maharashtra", district: "Mumbai" },
        { id: 2, name: "Suresh Patel", role: "Delivery Supervisor", location: "Delhi Zone", contact: "+91 98765 00002", status: "On Leave", state: "Delhi", district: "New Delhi" },
        { id: 3, name: "Priya Singh", role: "Support Executive", location: "Remote", contact: "+91 98765 00003", status: "Active", state: "Karnataka", district: "Bangalore" },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newStaff, setNewStaff] = useState({ name: "", role: "Warehouse Manager", location: "", contact: "", state: "", district: "" });

    const states = ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu"];
    const districts = {
        "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
        "Delhi": ["New Delhi", "North Delhi"],
        "Karnataka": ["Bangalore", "Mysore"],
        "Tamil Nadu": ["Chennai", "Coimbatore"]
    };

    const getFilteredStaff = () => {
        let filtered = staff;
        if (activeTab !== "All") {
            filtered = filtered.filter(s => s.role.includes(activeTab) || s.status === activeTab);
        }

        return filtered.filter(item => {
            const matchState = selectedState ? item.state === selectedState : true;
            const matchDistrict = selectedDistrict ? item.district === selectedDistrict : true;
            return matchState && matchDistrict;
        });
    };

    const handleAddStaff = () => {
        setStaff([...staff, { ...newStaff, id: Date.now(), status: "Active" }]);
        setShowModal(false);
        setNewStaff({ name: "", role: "Warehouse Manager", location: "", contact: "", state: "", district: "" });
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">👥 Staff Management</h2>
                    <p className="text-gray-500 text-sm">Manage access and roles for your team members.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition font-medium flex items-center gap-2"
                >
                    <span>+</span> Add Staff Member
                </button>
            </div>

            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <select
                    className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
                    value={selectedState}
                    onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(""); }}
                >
                    <option value="">All States</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

                <select
                    className="px-4 py-2 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    disabled={!selectedState}
                >
                    <option value="">All Districts</option>
                    {selectedState && districts[selectedState]?.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
            </div>


            <div className="flex border-b border-gray-200 gap-6">
                {["All", "Warehouse", "Delivery", "Support", "Active"].map(tab => (
                    <button
                        key={tab}
                        className={`pb-3 font-medium text-sm transition-colors border-b-2 ${activeTab === tab ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getFilteredStaff().map((member) => (
                    <div key={member.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                            {member.name[0]}
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-gray-900">{member.name}</h4>
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">{member.role}</p>

                            <div className="text-sm text-gray-600 space-y-1">
                                <div className="flex items-center gap-2">
                                    <span>📍</span> {member.location}
                                </div>
                                <div className="flex items-center gap-2">
                                    <span>📞</span> {member.contact}
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                                <span className={`px-2 py-1 text-xs rounded-full font-bold ${member.status === "Active" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                                    {member.status}
                                </span>
                                <button className="text-sm text-blue-600 hover:underline">Edit Role</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>


            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
                        <h3 className="text-xl font-bold mb-4">Add Staff Member</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={newStaff.name}
                                    onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="e.g. John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Role</label>
                                <select
                                    value={newStaff.role}
                                    onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none bg-white"
                                >
                                    <option>Warehouse Manager</option>
                                    <option>Delivery Supervisor</option>
                                    <option>Delivery Partner</option>
                                    <option>Support Executive</option>
                                    <option>Admin Assistant</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Work Location</label>
                                <input
                                    type="text"
                                    value={newStaff.location}
                                    onChange={(e) => setNewStaff({ ...newStaff, location: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                                    placeholder="e.g. Mumbai Warehouse"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number</label>
                                <input
                                    type="text"
                                    value={newStaff.contact}
                                    onChange={(e) => setNewStaff({ ...newStaff, contact: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                                    placeholder="+91..."
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-500 font-medium hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button onClick={handleAddStaff} className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">Add Member</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
