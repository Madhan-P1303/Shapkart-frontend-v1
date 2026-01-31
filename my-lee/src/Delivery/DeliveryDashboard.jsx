import { useState } from "react";
import { toast } from "react-hot-toast";

export default function DeliveryDashboard() {
    const [orders, setOrders] = useState([
        { id: "ORD-29384", customer: "Rahul Verma", address: "123, MG Road, Mumbai", status: "Pending", payment: "Prepaid", phone: "+91 9876543210" },
        { id: "ORD-29383", customer: "Anita Roy", address: "45, Park Street, Kolkata", status: "Shipped", payment: "COD", phone: "+91 9123456789" },
        { id: "ORD-29380", customer: "Arjun Das", address: "78, Anna Salai, Chennai", status: "Out for Delivery", payment: "Prepaid", phone: "+91 9988776655" },
    ]);

    const updateStatus = (id, newStatus) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
        toast.success(`Order ${id} status updated to ${newStatus}`);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-orange-100 text-orange-700";
            case "Shipped": return "bg-blue-100 text-blue-700";
            case "Out for Delivery": return "bg-purple-100 text-purple-700";
            case "Delivered": return "bg-green-100 text-green-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Delivery Dashboard</h2>
                <p className="text-gray-500">Manage your assigned deliveries and update tracking.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Pending Pickups</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{orders.filter(o => o.status === "Pending").length}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Active Deliveries</h3>
                    <p className="text-3xl font-bold text-blue-600 mt-2">{orders.filter(o => o.status !== "Delivered" && o.status !== "Pending").length}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium">Completed Today</h3>
                    <p className="text-3xl font-bold text-green-600 mt-2">{orders.filter(o => o.status === "Delivered").length}</p>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-bold text-gray-800">Assigned Orders</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-xs uppercase text-gray-500 font-semibold">Order ID</th>
                                <th className="px-6 py-4 text-xs uppercase text-gray-500 font-semibold">Customer Details</th>
                                <th className="px-6 py-4 text-xs uppercase text-gray-500 font-semibold">Address</th>
                                <th className="px-6 py-4 text-xs uppercase text-gray-500 font-semibold">Current Status</th>
                                <th className="px-6 py-4 text-xs uppercase text-gray-500 font-semibold">Update Tracking</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map(order => (
                                <tr key={order.id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                    <td className="px-6 py-4">
                                        <p className="font-medium text-gray-900">{order.customer}</p>
                                        <p className="text-xs text-gray-500">{order.phone}</p>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate" title={order.address}>
                                        {order.address}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                                            value={order.status}
                                            onChange={(e) => updateStatus(order.id, e.target.value)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Picked Up">Picked Up</option>
                                            <option value="In Transit">In Transit</option>
                                            <option value="Out for Delivery">Out for Delivery</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Returned">Returned</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
