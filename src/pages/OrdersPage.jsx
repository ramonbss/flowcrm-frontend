import React, { useState, useEffect } from 'react';
import api from '../api';
import OrdersList from '../components/OrdersList';

const OrdersPage = () => {
    // State to hold our orders array
    const [orders, setOrders] = useState([]);

    // State to track if we are currently loading data from the backend
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch the orders when this component first appears on the screen
    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            // Making a GET request to http://localhost:8000/api/orders/
            const response = await api.get('orders/');
            setOrders(response.data);
        } catch (err) {
            console.error("Error fetching orders:", err);
            setError("Failed to load orders from the server.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p>Loading orders from backend...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div style={{ marginTop: '2rem' }}>
            <h2 style={{ color: '#333' }}>All Orders</h2>
            <p style={{ color: '#666', marginBottom: '1rem' }}>
                Below is a list of all orders fetched from the Django backend.
                Each order contains a nested array of Line Items, demonstrating how React handles nested `.map()` loops.
            </p>

            {/* We pass the 'orders' state down to the child component as a prop */}
            <OrdersList orders={orders} />
        </div>
    );
};

export default OrdersPage;
