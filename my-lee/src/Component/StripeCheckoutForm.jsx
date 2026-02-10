import React, { useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const CARD_OPTIONS = {
    iconStyle: "solid",
    style: {
        base: {
            iconColor: "#2563EB",
            color: "#1F2937",
            fontWeight: 500,
            fontFamily: "Inter, Roboto, Open Sans, Segoe UI, sans-serif",
            fontSize: "16px",
            fontSmoothing: "antialiased",
            "::placeholder": { color: "#9CA3AF" },
        },
        invalid: {
            iconColor: "#EF4444",
            color: "#EF4444",
        },
    },
};

const StripeCheckoutForm = ({ onSuccess }) => {
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setLoading(true);

        const cardElement = elements.getElement(CardElement);

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: "card",
            card: cardElement,
        });

        if (!error) {
            try {
                const { id } = paymentMethod;
                setSuccess(true);
                console.log("Stripe Payment Method Created:", id);

                // Simulate backend processing time
                setTimeout(() => {
                    setLoading(false);
                    if (onSuccess) {
                        onSuccess(id);
                    } else {
                        toast.success("Payment Successful!");
                        // Navigate to home or orders page if no callback provided
                        navigate("/");
                    }
                }, 1500);

            } catch (error) {
                console.log("Error", error);
                toast.error("Payment processing failed");
                setLoading(false);
            }
        } else {
            console.log(error.message);
            toast.error(error.message);
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            {!success ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white border text-gray-900 border-gray-200 rounded-xl p-4 shadow-sm hover:border-blue-400 focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                        <CardElement options={CARD_OPTIONS} />
                    </div>

                    <button
                        type="submit"
                        disabled={!stripe || loading}
                        className={`w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-[0.98] 
              ${loading
                                ? "bg-gray-400 text-white cursor-not-allowed"
                                : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/30"
                            }`}
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Processing...
                            </div>
                        ) : (
                            <div className="flex items-center justify-center gap-2">
                                <span>Pay Securely</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                </svg>
                            </div>
                        )}
                    </button>

                    <div className="flex justify-center items-center gap-2 text-xs text-gray-500 mt-4">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-500">
                            <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">Payments are secure and encrypted by Stripe</span>
                    </div>
                </form>
            ) : (
                <div className="flex flex-col items-center justify-center py-6 animate-fade-in">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Payment Successful!</h3>
                    <p className="text-gray-500 text-center">Redirecting you...</p>
                </div>
            )}
        </div>
    );
};

export default StripeCheckoutForm;
