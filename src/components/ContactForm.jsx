import React, { useState } from 'react';
import api from '../api';

const ContactForm = ({ onContactCreated }) => {
    // --- Controlled Inputs Explanation ---
    // In pure HTML, an <input> keeps track of its own text internally.
    // In React "Controlled Inputs", we force the input to show exactly what is inside our useState variable.
    // This gives Javascript 100% control over the form data at all times.
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        notes: ''
    });

    const [error, setError] = useState(null);

    // This function updates the state every time the user types a single keystroke
    const handleChange = (e) => {
        const { name, value } = e.target;
        // We copy the old data (...prev) and overwrite just the field they typed in [name]: value
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        // Prevent the browser from refreshing the page on form submit
        e.preventDefault();
        setError(null);

        try {
            const response = await api.post('contacts/', formData);

            // Call the parent component's function to update the master list instantly
            onContactCreated(response.data);

            // Reset the form back to blank strings
            setFormData({
                first_name: '', last_name: '', email: '', phone: '', notes: ''
            });
        } catch (err) {
            // Our Django global exception handler structured the errors beautifully for us here
            console.error("Failed to create:", err);
            if (err.response?.data?.details) {
                setError(JSON.stringify(err.response.data.details));
            } else {
                setError("An unexpected error occurred.");
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {error && <div style={{ color: 'red', fontSize: '0.85rem' }}>{error}</div>}

            <input
                name="first_name"
                placeholder="First Name *"
                value={formData.first_name}
                onChange={handleChange}
                required
                style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />

            <input
                name="last_name"
                placeholder="Last Name *"
                value={formData.last_name}
                onChange={handleChange}
                required
                style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />

            <input
                type="email"
                name="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />

            <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />

            <textarea
                name="notes"
                placeholder="Notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />

            <button type="submit" style={{ padding: '10px', fontSize: '1rem', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
                Create Contact
            </button>
        </form>
    );
};

export default ContactForm;
