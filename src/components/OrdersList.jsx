import React from 'react';

import api from '../api';

const OrdersList = ({ orders, onOrderDeleted }) => {
    if (orders.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <p>No orders found in the database.</p>
            </div>
        );
    }

    const handleDelete = async (order) => {
        if (!window.confirm(`Are you sure you want to delete Order #${order.public_id.split('-')[0].toUpperCase()}? This will dealocate all line items.`)) {
            return;
        }
        try {
            await api.delete(`orders/${order.public_id}/`);
            if (onOrderDeleted) {
                onOrderDeleted(order.public_id);
            }
        } catch (error) {
            console.error("Failed to delete order:", error);
            alert("Could not delete order. Check console for details.");
        }
    };

    return (
        <ul className="orders-list">
            {/* 
              Outer .map() over all orders.
              Each order needs a unique `key`. 
            */}
            {orders.map((order) => (
                <li key={order.public_id} className="order-card">
                    <div className="order-header">
                        <span className="order-id">
                            Order #{order.public_id.split('-')[0].toUpperCase()}
                        </span>
                        {/* Dynamic class + value driven by the status string from Django */}
                        <span className={`status-badge status-${order.status.toLowerCase()}`}>
                            {order.status}
                        </span>
                        <button 
                            className="btn-delete" 
                            style={{ marginLeft: 'auto' }} 
                            onClick={() => handleDelete(order)}
                            title="Delete Order"
                        >
                            🗑️
                        </button>
                    </div>

                    <div className="order-meta">
                        <span>Contact ID: {order.contact}</span>
                        <span>Total: <strong>${order.total_amount}</strong></span>
                    </div>

                    {order.notes && (
                        <div className="order-notes">"{order.notes}"</div>
                    )}

                    <div className="line-items-section">
                        <p className="line-items-title">Line Items</p>
                        {order.items && order.items.length > 0 ? (
                            <ul className="line-items-list">
                                {/* 
                                  Inner .map() over each order's items array.
                                  Again, every item needs a unique `key`. 
                                */}
                                {order.items.map(item => (
                                    <li key={item.public_id} className="line-item">
                                        <span>
                                            <strong>{item.quantity}×</strong> {item.description}
                                        </span>
                                        <span className="line-item-price">
                                            ${(parseFloat(item.unit_price) * item.quantity).toFixed(2)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                                No items in this order.
                            </p>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default OrdersList;
