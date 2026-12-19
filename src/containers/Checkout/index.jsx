import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import { CheckoutForm } from "../../components";
import stripePromise from "../../config/stripeConfig";

export function Checkout() {
    const { state } = useLocation();

    if (!state?.clientSecret) {
        return <h2>Não foi possível carregar o pagamento.</h2>;
    }

    const options = {
        clientSecret: state.clientSecret,
        appearance: {
            theme: 'stripe',
        },
    };

    return (
        <Elements stripe={stripePromise} options={options}>
            <CheckoutForm />
        </Elements>
    );
}