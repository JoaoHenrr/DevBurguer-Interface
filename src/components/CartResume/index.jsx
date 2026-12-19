
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { toast } from 'react-toastify';
import { useCart } from '../../hooks/CartContext';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';
import { Button } from '../Button';
import { Container } from './styles';

export function CartResume() {
    const [finalPrice, setFinalPrice] = useState(0);
    const [deliveryTax] = useState(500);
    const [isLoading, setIsLoading] = useState(false);
    const [seconds, setSeconds] = useState(3);

    const navigate = useNavigate();
    const { cartProducts } = useCart();

    useEffect(() => {
        const sumAllItems = cartProducts.reduce((acc, current) => {
            return current.price * current.quantity + acc;
        }, 0);

        setFinalPrice(sumAllItems);
    }, [cartProducts]);

    const submitOrder = async () => {
        if (isLoading) return;

        if (!cartProducts.length) {
            toast.error('Seu carrinho está vazio!');
            return;
        }

        setIsLoading(true);
        setSeconds(3);

        try {
            const products = cartProducts.map(product => ({
                id: product.id,
                quantity: product.quantity,
            }));

            const { data } = await api.post(
                '/create-payment-intent',
                { products }
            );

            if (!data.clientSecret) {
                throw new Error('Não foi possível iniciar o pagamento.');
            }

            // Contagem regressiva antes de navegar
            for (let i = 3; i >= 0; i--) {
                setSeconds(i);

                if (i > 0) {
                    await new Promise(resolve =>
                        setTimeout(resolve, 1000)
                    );
                }
            }

            // Ao chegar em 0, vai para o pagamento
            navigate('/checkout', {
                state: data,
            });

        } catch (err) {
            console.error('Erro ao iniciar pagamento:', err);

            toast.error('Erro ao iniciar pagamento. Tente novamente!');

            setIsLoading(false);
        }
    };

    return (
        <div>
            <Container>
                <div className="container-top">
                    <h2 className="title">Resumo do Pedido</h2>

                    <p className="items">Itens</p>
                    <p className="items-price">
                        {formatPrice(finalPrice)}
                    </p>

                    <p className="delivery-tax">Taxa de Entrega</p>
                    <p className="delivery-tax-price">
                        {formatPrice(deliveryTax)}
                    </p>
                </div>

                <div className="container-bottom">
                    <p>Total</p>
                    <p>{formatPrice(finalPrice + deliveryTax)}</p>
                </div>
            </Container>

            <Button
                onClick={submitOrder}
                disabled={isLoading || !cartProducts.length}
            >
                {isLoading
                    ? seconds === 0
                        ? 'Preparando pagamento...'
                        : `Preparando pagamento... ${seconds}s`
                    : 'Finalizar Pedido'}
            </Button>
        </div>
    );
}
