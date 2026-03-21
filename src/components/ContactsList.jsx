import React from 'react';

// Props: data passed DOWN from a parent component to configure this child.
const ContactsList = ({ contacts }) => {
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
                </li>
            ))}
        </ul>
    );
};

export default ContactsList;
