
import { useStripe } from '@stripe/react-stripe-js';
import { useEffect, useState } from 'react';

import '../../components/Stripe/styles.css';

const STATUS_CONTENT_MAP = {
    succeeded: {
        text: 'Pagamento Efetuado com Sucesso',
        icon: '✓',
        iconColor: '#30B130',
        buttonText: 'Voltar para a loja',
        url: '/',
    },
    processing: {
        text: 'Pagamento em processamento',
        icon: '...',
        iconColor: '#6D6E78',
        buttonText: 'Voltar para a loja',
        url: '/',
    },
    requires_payment_method: {
        text: 'Falha no pagamento. Tente novamente.',
        icon: '×',
        iconColor: '#DF1B41',
        buttonText: 'Tentar novamente',
        url: '/carrinho',
    },
    default: {
        text: 'Algo deu errado. Tente novamente.',
        icon: '×',
        iconColor: '#DF1B41',
        buttonText: 'Tentar novamente',
        url: '/carrinho',
    },
};

export function CompletePayment() {
    const stripe = useStripe();

    const [status, setStatus] = useState('default');
    const [intentId, setIntentId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!stripe) return;

        const clientSecret = new URLSearchParams(
            window.location.search
        ).get('payment_intent_client_secret');

        if (!clientSecret) {
            setIsLoading(false);
            return;
        }

        stripe.retrievePaymentIntent(clientSecret)
            .then(({ paymentIntent, error }) => {
                if (error || !paymentIntent) {
                    setStatus('default');
                    return;
                }

                setStatus(paymentIntent.status);
                setIntentId(paymentIntent.id);
            })
            .catch(error => {
                console.error('Erro ao consultar pagamento:', error);
                setStatus('default');
            })
            .finally(() => {
                setIsLoading(false);
            });

    }, [stripe]);

    const currentStatus =
        STATUS_CONTENT_MAP[status] || STATUS_CONTENT_MAP.default;

    if (isLoading) {
        return (
            <div id="payment-status">
                <h2>Verificando seu pagamento...</h2>
            </div>
        );
    }

    return (
        <div className="container">
            <div id="payment-status">

                <div
                    id="status-icon"
                    style={{ backgroundColor: currentStatus.iconColor }}
                >
                    {currentStatus.icon}
                </div>

                <h2 id="status-text" className="status-title">
                    {currentStatus.text}
                </h2>

                {intentId && (
                    <div id="details-table">
                        <table>
                            <tbody>
                                <tr>
                                    <td className="TableLabel">ID</td>
                                    <td id="intent-id" className="TableContent">
                                        {intentId}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="TableLabel">Status</td>
                                    <td id="intent-status" className="TableContent">
                                        {status}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}

                {intentId && (
                    <a
                        href={`https://dashboard.stripe.com/payments/${intentId}`}
                        id="view-details"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        Ver detalhes
                    </a>
                )}

                {/* Botão agora aparece em todos os status */}
                <a
                    id="retry-button"
                    href={currentStatus.url}
                >
                    {currentStatus.buttonText}
                </a>

            </div>
        </div>
    );
}
