import React from "react";

export default function OrderTracking({ order }) {
    const steps = [
        { status: "Processing", label: "Order Placed", date: order.date, icon: "📋" },
        { status: "Packed", label: "Packed", date: "Est. +1 day", icon: "📦" },
        { status: "Shipped", label: "Shipped", date: "Est. +2 days", icon: "🚚" },
        { status: "Out for Delivery", label: "Out for Delivery", date: "Est. +4 days", icon: "🛵" },
        { status: "Delivered", label: "Delivered", date: "Est. +5 days", icon: "✅" },
    ];

    const getCurrentStepIndex = () => {
        switch (order.status) {
            case "Pending": return 0;
            case "Processing": return 1;
            case "Shipped": return 2;
            case "Out for Delivery": return 3;
            case "Delivered": return 5;
            case "Cancelled": return -1;
            default: return 0;
        }
    };

    const currentStep = getCurrentStepIndex();

    if (order.status === "Cancelled") {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <h3 className="text-red-700 font-bold text-lg">🚫 This Order has been Cancelled</h3>
                <p className="text-red-500 text-sm mt-1">If this was a mistake, please contact support.</p>
            </div>
        );
    }

    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span>📍</span> Tracking Timeline
            </h3>

            <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-100"></div>

                <div className="space-y-8 relative z-10">
                    {steps.map((step, index) => {
                        const isCompleted = index <= currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <div key={index} className="flex gap-4 items-start group">

                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all duration-300
                  ${isCompleted
                                        ? "bg-green-600 border-green-600 text-white scale-110 shadow-md"
                                        : isCurrent
                                            ? "bg-blue-600 border-blue-600 text-white scale-110 shadow-md animate-pulse"
                                            : "bg-white border-gray-200 text-gray-300"
                                    }`}
                                >
                                    {isCompleted ? "✓" : step.icon}
                                </div>


                                <div className={`transition-all duration-300 ${isCompleted ? "opacity-100" : "opacity-50 grayscale"}`}>
                                    <h4 className={`font-bold text-sm ${isCompleted ? "text-gray-900" : "text-gray-500"}`}>
                                        {step.label}
                                    </h4>
                                    <p className="text-xs text-gray-400 mt-1">{step.date}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
