import React, { useState } from 'react';
import api from '../api';

const ContactForm = ({ onContactCreated }) => {
    // --- Controlled Inputs ---
    // We bind each input's `value` to state so React ALWAYS knows the current form data.
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        notes: ''
    });
    const [error, setError] = useState(null);

    // Every single keystroke fires this, updating ONLY the relevant field via computed key [name].
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent browser from doing a full page refresh
        setError(null);
        try {
            const response = await api.post('contacts/', formData);
            onContactCreated(response.data); // Notify parent to update its list
            setFormData({ first_name: '', last_name: '', email: '', phone: '', notes: '' });
        } catch (err) {
            console.error("Failed to create:", err);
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

            <input className="form-input" name="first_name" placeholder="First Name *"
                value={formData.first_name} onChange={handleChange} required />

            <input className="form-input" name="last_name" placeholder="Last Name *"
                value={formData.last_name} onChange={handleChange} required />

            <input className="form-input" type="email" name="email" placeholder="Email *"
                value={formData.email} onChange={handleChange} required />

            <input className="form-input" name="phone" placeholder="Phone Number"
                value={formData.phone} onChange={handleChange} />

            <textarea className="form-input" name="notes" placeholder="Notes"
                value={formData.notes} onChange={handleChange} rows="3" />

            <button type="submit" className="btn-primary">Create Contact</button>
        </form>
    );
};

export default ContactForm;
