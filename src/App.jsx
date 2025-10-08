import React, { useState, useMemo } from 'react';
import AddressTable from './AddressTable';
import AddressForm from './AddressForm';
import Search from './Search';
import './App.css';

const App = () => {
    const [contacts, setContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingContact, setEditingContact] = useState(null);

    const addContact = (contact) => {
        const newContact = { ...contact, id: Date.now() };
        setContacts([...contacts, newContact]);
    };

    const updateContact = (updatedContact) => {
        setContacts(
            contacts.map((contact) =>
                contact.id === updatedContact.id ? updatedContact : contact
            )
        );
        setEditingContact(null);
    };

    const deleteContact = (id) => {
        setContacts(contacts.filter((contact) => contact.id !== id));
    };

    const startEditing = (contact) => {
        setEditingContact(contact);
    };

    const cancelEditing = () => {
        setEditingContact(null);
    };

    const filteredContacts = useMemo(() => {
        return contacts.filter(
            (contact) =>
                contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                contact.phone.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [contacts, searchTerm]);

    return (
        <div className="app-container">
            <h1>Address Book</h1>
            <AddressForm
                addContact={addContact}
                editingContact={editingContact}
                updateContact={updateContact}
                cancelEditing={cancelEditing}
            />
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <AddressTable
                contacts={filteredContacts}
                startEditing={startEditing}
                deleteContact={deleteContact}
            />
        </div>
    );
};

export default App;