import React, { useState, useEffect } from "react";

export default function AdminLogistics() {
    const [activeTab, setActiveTab] = useState("partners");
    const [selectedState, setSelectedState] = useState("");
    const [selectedDistrict, setSelectedDistrict] = useState("");

    const [partners, setPartners] = useState([
        { id: 1, name: "FastTrack Logistics", rate: "Standard", contact: "+91 98765 43210", status: "Active", state: "Maharashtra", district: "Mumbai" },
        { id: 2, name: "Express Bees", rate: "Premium", contact: "+91 91234 56789", status: "Active", state: "Delhi", district: "New Delhi" },
        { id: 3, name: "BlueDart", rate: "Standard", contact: "+91 99887 76655", status: "Inactive", state: "Karnataka", district: "Bangalore" },
    ]);

    const [warehouses, setWarehouses] = useState([
        { id: 1, name: "Central Hub - Mumbai", location: "Mumbai, MH", capacity: "10,000 sqft", manager: "Rishabh Pant", state: "Maharashtra", district: "Mumbai" },
        { id: 2, name: "North Zone - Delhi", location: "New Delhi, DL", capacity: "8,000 sqft", manager: "Virat Kohli", state: "Delhi", district: "New Delhi" },
        { id: 3, name: "South Hub - Bangalore", location: "Bangalore, KA", capacity: "12,000 sqft", manager: "MS Dhoni", state: "Karnataka", district: "Bangalore" },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newItem, setNewItem] = useState({ name: "", detail1: "", detail2: "", state: "", district: "" });

    const states = ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu"];
    const districts = {
        "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
        "Delhi": ["New Delhi", "North Delhi"],
        "Karnataka": ["Bangalore", "Mysore"],
        "Tamil Nadu": ["Chennai", "Coimbatore"]
    };

    const getFilteredData = (data) => {
        return data.filter(item => {
            const matchState = selectedState ? item.state === selectedState : true;
            const matchDistrict = selectedDistrict ? item.district === selectedDistrict : true;
            return matchState && matchDistrict;
        });
    };

    const handleAddItem = () => {
        if (activeTab === "partners") {
            setPartners([...partners, {
                id: Date.now(),
                name: newItem.name,
                rate: newItem.detail1,
                contact: newItem.detail2,
                status: "Active",
                state: newItem.state,
                district: newItem.district
            }]);
        } else {
            setWarehouses([...warehouses, {
                id: Date.now(),
                name: newItem.name,
                location: newItem.detail1,
                manager: newItem.detail2,
                capacity: "5,000 sqft",
                state: newItem.state,
                district: newItem.district
            }]);
        }
        setShowModal(false);
        setNewItem({ name: "", detail1: "", detail2: "", state: "", district: "" });
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">🚚 Logistics & Operations</h2>
                    <p className="text-gray-500 text-sm">Manage your delivery fleet and warehouse locations.</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition font-medium flex items-center gap-2"
                >
                    <span>+</span> Add {activeTab === "partners" ? "Partner" : "Warehouse"}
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
                <button
                    className={`pb-3 font-medium text-sm transition-colors border-b-2 ${activeTab === "partners" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
                    onClick={() => setActiveTab("partners")}
                >
                    Delivery Partners
                </button>
                <button
                    className={`pb-3 font-medium text-sm transition-colors border-b-2 ${activeTab === "warehouses" ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"}`}
                    onClick={() => setActiveTab("warehouses")}
                >
                    Warehouses
                </button>
            </div>


            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                                <th className="px-6 py-4">{activeTab === "partners" ? "Partner Name" : "Warehouse Name"}</th>
                                <th className="px-6 py-4">{activeTab === "partners" ? "Service Level" : "Location"}</th>
                                <th className="px-6 py-4">{activeTab === "partners" ? "Contact Info" : "Manager"}</th>
                                <th className="px-6 py-4">State / District</th>
                                <th className="px-6 py-4">Status / Capacity</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {activeTab === "partners" ? (
                                getFilteredData(partners).map(p => (
                                    <tr key={p.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-semibold text-gray-900">{p.name}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <span className={`px-2 py-1 rounded text-xs border ${p.rate === "Premium" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}>
                                                {p.rate}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 font-mono">{p.contact}</td>
                                        <td className="px-6 py-4 text-gray-600">{p.state}, {p.district}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${p.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-red-500 transition">Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                getFilteredData(warehouses).map(w => (
                                    <tr key={w.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-semibold text-gray-900">{w.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{w.location}</td>
                                        <td className="px-6 py-4 text-gray-600">{w.manager}</td>
                                        <td className="px-6 py-4 text-gray-600">{w.state}, {w.district}</td>
                                        <td className="px-6 py-4 text-gray-600">{w.capacity}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-red-500 transition">Delete</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>


            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
                        <h3 className="text-xl font-bold mb-4">Add New {activeTab === "partners" ? "Partner" : "Warehouse"}</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    value={newItem.name}
                                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder={activeTab === "partners" ? "e.g. DHL Express" : "e.g. West Zone Hub"}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">{activeTab === "partners" ? "Service Type" : "Location"}</label>
                                <input
                                    type="text"
                                    value={newItem.detail1}
                                    onChange={(e) => setNewItem({ ...newItem, detail1: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                                    placeholder={activeTab === "partners" ? "Standard / Premium" : "City, State"}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">{activeTab === "partners" ? "Contact Number" : "Manager Name"}</label>
                                <input
                                    type="text"
                                    value={newItem.detail2}
                                    onChange={(e) => setNewItem({ ...newItem, detail2: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                                    placeholder={activeTab === "partners" ? "+91..." : "Full Name"}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-500 font-medium hover:bg-gray-100 rounded-lg">Cancel</button>
                            <button onClick={handleAddItem} className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">Add Item</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
