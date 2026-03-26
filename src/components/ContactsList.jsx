import React from 'react';

import api from '../api';

// Props: data passed DOWN from a parent component to configure this child.
const ContactsList = ({ contacts, onContactDeleted }) => {
    if (contacts.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">👤</div>
                <p>No contacts yet. Create one using the form!</p>
            </div>
        );
    }

    // Get initials from first name and last name for the avatar
    const getInitials = (contact) =>
        `${contact.first_name?.[0] ?? ''}${contact.last_name?.[0] ?? ''}`.toUpperCase();

    const handleDelete = async (contact) => {
        if (!window.confirm(`Are you sure you want to delete ${contact.first_name}?`)) {
            return;
        }
        try {
            await api.delete(`contacts/${contact.public_id}/`);
            if (onContactDeleted) {
                onContactDeleted(contact.public_id);
            }
        } catch (error) {
            console.error("Failed to delete contact:", error);
            alert("Could not delete contact. Check console for details.");
        }
    };

    return (
        <ul className="contacts-list">
            {/*
              .map() turns the contacts array into a list of JSX elements.
              Each element MUST have a unique `key` prop so React can track changes efficiently.
            */}
            {contacts.map((contact) => (
                <li key={contact.public_id} className="contact-card">
                    <div className="contact-avatar">
                        {getInitials(contact)}
                    </div>
                    <div className="contact-info">
                        <div className="contact-name">
                            {contact.first_name} {contact.last_name}
                        </div>
                        <div className="contact-details">
                            <span className="contact-detail-item">✉️ {contact.email}</span>
                            {contact.phone && (
                                <span className="contact-detail-item">📞 {contact.phone}</span>
                            )}
                        </div>
                    </div>
                    <button 
                        className="btn-delete" 
                        onClick={() => handleDelete(contact)}
                        title="Delete Contact"
                    >
                        🗑️
                    </button>
                </li>
            ))}
        </ul>
    );
};

export default ContactsList;
