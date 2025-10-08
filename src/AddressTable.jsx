import React from 'react';

const AddressTable = ({ contacts, startEditing, deleteContact }) => {
    return (
        <div className="table-container">
            {contacts.length === 0 ? (
                <p>No data to display.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contacts.map((contact) => (
                            <tr key={contact.id}>
                                <td>{contact.id}</td>
                                <td>{contact.firstName}</td>
                                <td>{contact.lastName}</td>
                                <td>{contact.phone}</td>
                                <td>
                                    <button onClick={() => startEditing(contact)}>Edit</button>
                                    <button onClick={() => deleteContact(contact.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AddressTable;