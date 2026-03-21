import React, { useState, useEffect } from 'react';
import api from '../api';
import OrdersList from '../components/OrdersList';

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await api.get('orders/');
            setOrders(response.data);
        } catch (err) {
            console.error("Error fetching orders:", err);
            setError("Failed to load orders from the server.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p style={{ color: 'var(--text-muted)', padding: '2rem' }}>Loading orders...</p>;
    if (error) return <p className="form-error">{error}</p>;

    return (
        <>
            <div className="page-header">
                <h2>Orders</h2>
                <p>All orders and their line items from the backend.</p>
            </div>
            {/* Pass the orders array down to the child component as a prop */}
            <OrdersList orders={orders} />
        </>
    );
};

export default OrdersPage;
