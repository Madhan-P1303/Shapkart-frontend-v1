import { useState } from "react";
import { toast } from 'react-hot-toast';
import { downloadInvoice } from "../Utils/InvoiceUtil";

export default function SellerPayments() {
    const [activeTab, setActiveTab] = useState("Transactions");


    const [nextPayout, setNextPayout] = useState("2026-02-01");
    const [isEditingPayout, setIsEditingPayout] = useState(false);

    // ... walletBalance and lastPayout remains same ...
    const walletBalance = 124500;
    const lastPayout = "2026-01-15";

    const transactions = [
        { id: "TXN-8823", date: "2026-01-28", type: "Order Credit", amount: 4500, status: "Completed" },
        { id: "TXN-8824", date: "2026-01-27", type: "Order Credit", amount: 12000, status: "Completed" },
        { id: "TXN-8825", date: "2026-01-25", type: "Payout", amount: -58000, status: "Processed" },
        { id: "TXN-8826", date: "2026-01-24", type: "Order Credit", amount: 2500, status: "Completed" },
    ];

    const handleDownloadInvoice = (invoiceId) => {
        // Mock data for the invoice
        const mockInvoiceData = {
            id: invoiceId,
            date: "2026-01-28",
            billTo: { name: "John Doe", address: "123 Main St, Springfield", email: "john@example.com" },
            shipTo: { name: "John Doe", address: "123 Main St, Springfield" },
            items: [
                { name: "Ultra Slim Laptop", price: 12000, quantity: 1, total: 12000 },
                { name: "Shipping", price: 500, quantity: 1, total: 500 }
            ],
            subtotal: 12500,
            tax: 2250,
            total: 14750
        };
        downloadInvoice(mockInvoiceData);
        toast.success(`Downloading Invoice ${invoiceId}`);
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">💳 Payments & Payouts</h2>
                    <p className="text-gray-500 text-sm">Manage your earnings and withdrawals</p>
                </div>
                <button
                    onClick={() => handleDownloadInvoice("INV-GEN-001")}
                    className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm font-medium text-sm"
                >
                    Download Invoice
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
                    <span className="text-gray-500 text-sm mb-1">Wallet Balance</span>
                    <strong className="text-4xl font-bold text-green-600">₹{walletBalance.toLocaleString()}</strong>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
                    <span className="text-gray-500 text-sm mb-1">Last Payout</span>
                    <strong className="text-2xl font-bold text-gray-900">{lastPayout}</strong>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center relative group">
                    {/* Edit Icon */}
                    {!isEditingPayout && (
                        <button
                            onClick={() => setIsEditingPayout(true)}
                            className="absolute top-2 right-2 p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                            title="Edit Payout Date"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                        </button>
                    )}

                    <span className="text-gray-500 text-sm mb-1">Next Estimated Payout</span>

                    {isEditingPayout ? (
                        <div className="flex items-center gap-2 mt-1">
                            <input
                                type="date"
                                value={nextPayout}
                                onChange={(e) => setNextPayout(e.target.value)}
                                className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                onClick={() => setIsEditingPayout(false)}
                                className="bg-green-100 text-green-700 p-1.5 rounded hover:bg-green-200 transition-colors"
                                title="Save"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </button>
                        </div>
                    ) : (
                        <strong className="text-2xl font-bold text-blue-600">{nextPayout}</strong>
                    )}
                </div>
            </div>


            <div className="flex border-b border-gray-200 gap-6 mb-4">
                {["Transactions", "Payouts", "Invoices"].map(tab => (
                    <button
                        key={tab}
                        className={`pb-3 font-medium text-sm transition-colors border-b-2 ${activeTab === tab
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
                            }`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    {activeTab === "Invoices" ? (
                        <div className="p-4">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-bold text-gray-700">Invoices List</h3>
                                <button onClick={() => toast.success("Invoice generator opened (Mock)")} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                                    + Add Invoice
                                </button>
                            </div>
                            <table className="w-full border-collapse text-left">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        <th className="py-3 px-4 text-sm font-semibold text-gray-600">Invoice ID</th>
                                        <th className="py-3 px-4 text-sm font-semibold text-gray-600">Date</th>
                                        <th className="py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                                        <th className="py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                                        <th className="py-3 px-4 text-sm font-semibold text-gray-600">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium text-gray-900">INV-2026-001</td>
                                        <td className="py-3 px-4 text-gray-600">2026-01-28</td>
                                        <td className="py-3 px-4 font-bold">₹15,000</td>
                                        <td className="py-3 px-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">PAID</span></td>
                                        <td className="py-3 px-4">
                                            <button onClick={() => handleDownloadInvoice("INV-2026-001")} className="text-blue-600 hover:underline text-sm font-medium">Download</button>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium text-gray-900">INV-2026-002</td>
                                        <td className="py-3 px-4 text-gray-600">2026-01-20</td>
                                        <td className="py-3 px-4 font-bold">₹8,500</td>
                                        <td className="py-3 px-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">PAID</span></td>
                                        <td className="py-3 px-4">
                                            <button onClick={() => handleDownloadInvoice("INV-2026-002")} className="text-blue-600 hover:underline text-sm font-medium">Download</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Transaction ID</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Date</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Type</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Amount</th>
                                    <th className="text-left py-4 px-6 font-semibold text-gray-600 text-sm uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map((txn) => (
                                    <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 text-gray-900 font-medium">{txn.id}</td>
                                        <td className="py-4 px-6 text-gray-600">{txn.date}</td>
                                        <td className="py-4 px-6 text-gray-600">{txn.type}</td>
                                        <td className="py-4 px-6 font-bold" style={{ color: txn.type === 'Payout' ? '#dc2626' : '#16a34a' }}>
                                            {txn.type === 'Payout' ? '-' : '+'}₹{Math.abs(txn.amount).toLocaleString()}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${txn.status === 'Completed' || txn.status === 'Processed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                                {txn.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
