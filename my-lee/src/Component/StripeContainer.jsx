import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripeCheckoutForm from "./StripeCheckoutForm";

const PUBLIC_KEY = "pk_test_51BTUDGJAJfZb9HEBwDg86TN1KNprHjkfipXmEDMb0gSCassn5T3ZfxsAbcgKVmAIXF7oZ6ItlZZbXO6idTHE67IM007EwQ4uN3"; // Stripe public test key

const stripeTestPromise = loadStripe(PUBLIC_KEY);

const StripeContainer = ({ onSuccess }) => {
    return (
        <Elements stripe={stripeTestPromise}>
            <StripeCheckoutForm onSuccess={onSuccess} />
        </Elements>
    );
};

export default StripeContainer;
