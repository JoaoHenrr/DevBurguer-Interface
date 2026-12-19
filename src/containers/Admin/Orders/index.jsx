
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { orderStatusOptions } from './orderStatus';
import { Row } from './row';
import { Filter, FilterOption } from './styles';

export function Orders() {

    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [activeStatus, setActiveStatus] = useState(0);

    useEffect(() => {

        async function loadOrders() {
            const { data } = await api.get('orders');

            setOrders(data);
        }

        loadOrders();

    }, []);

    function createData(order) {
        return {
            name: order.user.name,
            orderId: order._id,
            data: order.createdAt,
            status: order.status,
            products: order.products,
        };
    }

    // Atualiza os pedidos filtrados sempre que
    // os pedidos ou o filtro selecionado mudarem.
    useEffect(() => {

        if (activeStatus === 0) {
            setFilteredOrders(orders);
            return;
        }

        const selectedStatus = orderStatusOptions.find(
            (item) => item.id === activeStatus
        );

        if (!selectedStatus) return;

        const newFilteredOrders = orders.filter(
            (order) => order.status === selectedStatus.value
        );

        setFilteredOrders(newFilteredOrders);

    }, [orders, activeStatus]);

    function handleStatus(status) {
        setActiveStatus(status.id);
    }

    // Transforma os pedidos no formato esperado pela tabela.
    const rows = filteredOrders.map(order => createData(order));

    return (
        <>
            <Filter>
                {orderStatusOptions.map((status) => (
                    <FilterOption
                        key={status.id}
                        onClick={() => handleStatus(status)}
                        $isActiveStatus={activeStatus === status.id}
                    >
                        {status.label}
                    </FilterOption>
                ))}
            </Filter>

            <TableContainer component={Paper}>
                <Table aria-label="collapsible table">
                    <TableHead>
                        <TableRow>
                            <TableCell />
                            <TableCell>Pedido</TableCell>
                            <TableCell>Cliente</TableCell>
                            <TableCell>Data do Pedido</TableCell>
                            <TableCell>Status</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {rows.map((row) => (
                            <Row
                                key={row.orderId}
                                row={row}
                                orders={orders}
                                setOrders={setOrders}
                            />
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}
