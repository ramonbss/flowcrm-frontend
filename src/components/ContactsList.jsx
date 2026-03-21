import React from 'react';

// "Props" (properties) are parameters passed down from a parent component to this child.
const ContactsList = ({ contacts }) => {
    if (contacts.length === 0) {
        return <p>No contacts found. Create one!</p>;
    }

    return (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
            {/* 
        To display a list in React, we use the JavaScript .map() function.
        IMPORTANT: Every item in a mapped list MUST have a unique "key" prop.
        This unique key tells React exactly which item is updated, added, or removed, making lists insanely fast.
      */}
            {contacts.map((contact) => (
                <li
                    key={contact.public_id}
                    style={{ padding: '15px', border: '1px solid #ddd', marginBottom: '10px', borderRadius: '4px', backgroundColor: '#f9f9f9' }}
                >
                    <strong style={{ fontSize: '1.1rem' }}>{contact.first_name} {contact.last_name}</strong>
                    <br />
                    <span style={{ fontSize: '0.9rem', color: '#555' }}>
                        ✉️ {contact.email} | 📞 {contact.phone || 'No Phone provided'}
                    </span>
                </li>
            ))}
        </ul>
    );
};

export default ContactsList;
