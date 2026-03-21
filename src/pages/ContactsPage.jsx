import React, { useState, useEffect } from 'react';
import api from '../api';
import ContactsList from '../components/ContactsList';
import ContactForm from '../components/ContactForm';

const ContactsPage = () => {
    // useState creates a "variable" that React watches. When it changes, React redraws the screen.
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    // useEffect with [] runs only ONCE when the component first appears on screen.
    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const response = await api.get('contacts/');
            setContacts(response.data);
        } catch (error) {
            console.error("Error fetching contacts:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleContactCreated = (newContact) => {
        // Prepend the new contact to the list without a page refresh
        setContacts(prev => [newContact, ...prev]);
    };

    if (loading) return <p style={{ color: 'var(--text-muted)', padding: '2rem' }}>Loading contacts...</p>;

    return (
        // <> is a React Fragment - groups elements without adding an extra <div> to the DOM.
        <>
            <div className="page-header">
                <h2>Contacts</h2>
                <p>Manage your customer and lead contacts.</p>
            </div>

            <div className="contacts-layout">
                {/* Left: Form */}
                <div className="card">
                    <p className="card-title">Add New Contact</p>
                    {/* Passing handleContactCreated as a prop (callback) to the child */}
                    <ContactForm onContactCreated={handleContactCreated} />
                </div>

                {/* Right: List */}
                <div>
                    <ContactsList contacts={contacts} />
                </div>
            </div>
        </>
    );
};

export default ContactsPage;
