import React, { useState, useEffect } from 'react';
import api from '../api';
import ContactsList from '../components/ContactsList';
import ContactForm from '../components/ContactForm';

const ContactsPage = () => {
    // --- useState Explanation ---
    // useState creates a "variable" that React watches. When it changes, React automatically redraws the screen!
    // 'contacts' is the data, 'setContacts' is the function we use to update it.
    const [contacts, setContacts] = useState([]);

    // 'loading' tracks if we are waiting for the Django API
    const [loading, setLoading] = useState(true);

    // --- useEffect Explanation ---
    // useEffect tells React: "Run this piece of code at a specific time."
    // By passing an empty array [] at the end, it tells React: "Run this ONLY ONCE when the component first appears."
    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            // Calling our Django API via Axios
            const response = await api.get('contacts/');
            setContacts(response.data);
        } catch (error) {
            console.error("Error fetching contacts:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleContactCreated = (newContact) => {
        // When a new contact is created by the form, we add it to our existing list without refreshing the page!
        // Takes the old array (prev), drops the new contact precisely at the top, and redraws the screen instantly.
        setContacts(prev => [newContact, ...prev]);
    };

    if (loading) return <p>Loading contacts from backend...</p>;

    return (
        // --- Fragments Explanation ---
        // <></> is a React Fragment. It groups elements together without adding an extra unnecessary <div> wrapper to the HTML DOM.
        <>
            <div style={{ display: 'flex', gap: '4rem', marginTop: '2rem' }}>

                {/* Left Side: Create Form */}
                <div style={{ flex: 1, backgroundColor: '#f0f4f8', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ marginTop: 0, color: '#333' }}>Add New Contact</h3>
                    {/* Passing the handleContactCreated function as a "Prop" to the child component */}
                    <ContactForm onContactCreated={handleContactCreated} />
                </div>

                {/* Right Side: Contact List */}
                <div style={{ flex: 2 }}>
                    <h3 style={{ marginTop: 0, color: '#333' }}>Your Contacts</h3>
                    {/* Passing the contacts array state as a "Prop" to the child component */}
                    <ContactsList contacts={contacts} />
                </div>
            </div>
        </>
    );
};

export default ContactsPage;
