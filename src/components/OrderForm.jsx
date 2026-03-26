import React, { useState, useEffect } from 'react';
import api from '../api';

const OrderForm = ({ onOrderCreated }) => {
    const [contacts, setContacts] = useState([]);
    
    // Core order fields
    const [formData, setFormData] = useState({
        contact: '',
        status: 'DRAFT',
        notes: ''
    });

    // Line items
    const [items, setItems] = useState([
        { description: '', quantity: 1, unit_price: '' }
    ]);

    const [error, setError] = useState(null);
    const [loadingContacts, setLoadingContacts] = useState(true);

    // Fetch contacts for the dropdown
    useEffect(() => {
        const fetchContacts = async () => {
            try {
                const response = await api.get('contacts/');
                setContacts(response.data);
                if (response.data.length > 0) {
                    setFormData(prev => ({ ...prev, contact: response.data[0].public_id }));
                }
            } catch (err) {
                console.error("Error fetching contacts for form:", err);
            } finally {
                setLoadingContacts(false);
            }
        };
        fetchContacts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const addLineItem = () => {
        setItems(prev => [...prev, { description: '', quantity: 1, unit_price: '' }]);
    };

    const removeLineItem = (index) => {
        if (items.length === 1) return; // keep at least one
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        
        // Basic validation
        if (!formData.contact) {
            setError("Please select a contact.");
            return;
        }

        // Filter out empty items
        const validItems = items.filter(item => item.description.trim() !== '' && item.unit_price !== '');

        const payload = {
            contact: formData.contact,
            status: formData.status,
            notes: formData.notes,
            items: validItems.map(item => ({
                ...item,
                quantity: Number(item.quantity),
                unit_price: Number(item.unit_price)
            }))
        };

        try {
            const response = await api.post('orders/', payload);
            onOrderCreated(response.data);
            
            // Reset form
            setFormData(prev => ({ ...prev, notes: '' }));
            setItems([{ description: '', quantity: 1, unit_price: '' }]);
        } catch (err) {
            console.error("Failed to create order:", err);
            if (err.response?.data?.details) {
                setError(JSON.stringify(err.response.data.details));
            } else {
                setError("An unexpected error occurred.");
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="contact-form">
            {error && <div className="form-error">{error}</div>}

            <select 
                className="form-input" 
                name="contact" 
                value={formData.contact} 
                onChange={handleChange} 
                required
                disabled={loadingContacts}
            >
                {loadingContacts ? (
                    <option value="">Loading contacts...</option>
                ) : (
                    contacts.map(c => (
                        <option key={c.public_id} value={c.public_id}>
                            {c.first_name} {c.last_name}
                        </option>
                    ))
                )}
            </select>

            <select 
                className="form-input" 
                name="status" 
                value={formData.status} 
                onChange={handleChange} 
                required
            >
                <option value="DRAFT">DRAFT</option>
                <option value="SENT">SENT</option>
                <option value="PAID">PAID</option>
                <option value="CANCELLED">CANCELLED</option>
            </select>

            <textarea 
                className="form-input" 
                name="notes" 
                placeholder="Order Notes (Optional)"
                value={formData.notes} 
                onChange={handleChange} 
                rows="2" 
            />

            <div className="line-items-section" style={{ marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <p className="line-items-title" style={{ margin: 0 }}>Line Items</p>
                    <button type="button" className="btn-primary" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }} onClick={addLineItem}>
                        + Add Item
                    </button>
                </div>

                {items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <input 
                            className="form-input" 
                            style={{ flex: 2, marginBottom: 0 }} 
                            placeholder="Description *" 
                            value={item.description} 
                            onChange={(e) => handleItemChange(idx, 'description', e.target.value)} 
                            required 
                        />
                        <input 
                            className="form-input" 
                            type="number" 
                            step="0.01"
                            min="0"
                            style={{ flex: 1, marginBottom: 0 }} 
                            placeholder="Price *" 
                            value={item.unit_price} 
                            onChange={(e) => handleItemChange(idx, 'unit_price', e.target.value)} 
                            required 
                        />
                        <input 
                            className="form-input" 
                            type="number" 
                            min="1"
                            style={{ width: '60px', marginBottom: 0 }} 
                            value={item.quantity} 
                            onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)} 
                            required 
                        />
                        <button 
                            type="button" 
                            className="btn-delete" 
                            onClick={() => removeLineItem(idx)}
                            disabled={items.length === 1}
                            style={{ opacity: items.length === 1 ? 0.3 : 1 }}
                            title="Remove Item"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>Create Order</button>
        </form>
    );
};

export default OrderForm;
