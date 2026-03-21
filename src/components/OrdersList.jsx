import React from 'react';

const OrdersList = ({ orders }) => {
    if (orders.length === 0) {
        return <p>No orders found. (Creation is typically done via another process or the backend for now!)</p>;
    }

    return (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
            {/* 
        This is an example of nested list rendering in React. 
        First, we map over the orders array.
      */}
            {orders.map((order) => (
                <li
                    key={order.public_id}
                    style={{ padding: '15px', border: '1px solid #ddd', marginBottom: '15px', borderRadius: '4px', backgroundColor: '#fdfdfd' }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <strong style={{ fontSize: '1.2rem' }}>Order #{order.public_id.split('-')[0]}...</strong>
                        <span style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            backgroundColor: order.status === 'PAID' ? '#d4edda' : order.status === 'CANCELLED' ? '#f8d7da' : '#fff3cd',
                            color: order.status === 'PAID' ? '#155724' : order.status === 'CANCELLED' ? '#721c24' : '#856404'
                        }}>
                            {order.status}
                        </span>
                    </div>

                    <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#555' }}>
                        Contact ID: {order.contact} | Total: ${order.total_amount}
                    </p>

                    {order.notes && (
                        <p style={{ fontStyle: 'italic', fontSize: '0.85rem', color: '#777', backgroundColor: '#f1f1f1', padding: '6px', borderRadius: '4px' }}>
                            Notes: {order.notes}
                        </p>
                    )}

                    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px', border: '1px dashed #ccc' }}>
                        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.9rem' }}>Line Items:</h4>
                        {order.items && order.items.length > 0 ? (
                            <ul style={{ paddingLeft: '20px', margin: 0, fontSize: '0.85rem', color: '#444' }}>
                                {/* 
                                   Here we map over the nested array of items inside EACH order.
                                   Notice we need a unique key here too! 
                                */}
                                {order.items.map(item => (
                                    <li key={item.public_id}>
                                        {item.quantity}x {item.description} - ${(parseFloat(item.unit_price) * item.quantity).toFixed(2)}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <span style={{ fontSize: '0.85rem', color: '#888' }}>No items in this order.</span>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default OrdersList;
