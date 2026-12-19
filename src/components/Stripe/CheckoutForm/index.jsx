
import {
    PaymentElement,
    useElements,
    useStripe
} from '@stripe/react-stripe-js';

import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { toast } from 'react-toastify';
import { useCart } from '../../../hooks/CartContext';
import { api } from '../../../services/api';
import '../styles.css';

export function CheckoutForm() {
    const { cartProducts, clearCart } = useCart();

    const navigate = useNavigate();
    const location = useLocation();

    const stripe = useStripe();
    const elements = useElements();

    const clientSecret = location.state?.clientSecret;

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements || isLoading) {
            toast.error('Stripe ainda não está pronto. Tente novamente.');
            return;
        }

        if (!clientSecret) {
            toast.error('Sessão de pagamento inválida. Tente novamente.');
            return;
        }

        setIsLoading(true);
        setMessage(null);

        try {
            // 1. Validar os dados do formulário
            const { error: submitError } = await elements.submit();

            if (submitError) {
                setMessage(submitError.message);
                toast.error(submitError.message);
                return;
            }

            // 2. Confirmar pagamento
            const { error, paymentIntent } = await stripe.confirmPayment({
                elements,
                confirmParams: {
                    return_url: `${window.location.origin}/complete`,
                },
                redirect: 'if_required',
            });

            if (error) {
                setMessage(error.message);
                toast.error(error.message);
                return;
            }

            // 3. Verificar o status do pagamento
            if (!paymentIntent) {
                // Se o Stripe precisar redirecionar,
                // ele fará isso usando a return_url.
                return;
            }

            if (paymentIntent.status === 'processing') {
                navigate(
                    `/complete?payment_intent_client_secret=${clientSecret}`,
                    { replace: true }
                );
                return;
            }

            if (paymentIntent.status !== 'succeeded') {
                toast.info('O pagamento ainda não foi confirmado.');
                return;
            }

            // 4. Preparar produtos
            const products = cartProducts.map(product => ({
                id: product.id,
                quantity: product.quantity,
            }));

            // 5. Criar pedido
            const { status } = await api.post(
                '/orders',
                { products },
                {
                    validateStatus: () => true,
                }
            );

            if (status === 200 || status === 201) {
                toast.success('Pedido realizado com sucesso!');

                clearCart();

                navigate(
                    `/complete?payment_intent_client_secret=${clientSecret}`,
                    { replace: true }
                );

            } else if (status === 409) {
                toast.error('Falha ao realizar seu pedido.');
            } else {
                throw new Error('Não foi possível criar o pedido.');
            }

        } catch (error) {
            console.error('Erro no checkout:', error);

            toast.error(
                error.response?.data?.message ||
                'Falha no sistema! Tente novamente.'
            );

        } finally {
            setIsLoading(false);
        }
    };

    const paymentElementOptions = {
        layout: 'accordion',
    };

    return (
        <div className="container">
            <form id="payment-form" onSubmit={handleSubmit}>

                <PaymentElement
                    id="payment-element"
                    options={paymentElementOptions}
                />

                <button
                    disabled={isLoading || !stripe || !elements}
                    id="submit"
                    className="button"
                >
                    <span id="button-text">
                        {isLoading ? (
                            <div className="spinner" id="spinner"></div>
                        ) : (
                            'Pagar agora'
                        )}
                    </span>
                </button>

                {message && (
                    <div id="payment-message">
                        {message}
                    </div>
                )}

            </form>
        </div>
    );
}
