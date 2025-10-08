import React, { useState, useEffect } from 'react';

const initialFormState = { id: null, firstName: '', lastName: '', phone: '' };

const AddressForm = ({ addContact, editingContact, updateContact, cancelEditing }) => {
    const [contact, setContact] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingContact) {
            setContact(editingContact);
        } else {
            setContact(initialFormState);
        }
    }, [editingContact]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setContact({ ...contact, [name]: value });
    };

    const validate = () => {
        const newErrors = {};
        if (!contact.firstName) newErrors.firstName = 'The first name is required';
        if (!contact.lastName) newErrors.lastName = 'The last name is required';
        if (!contact.phone) newErrors.phone = 'The phone is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        if (contact.id) {
            updateContact(contact);
        } else {
            addContact(contact);
        }

        setContact(initialFormState);
        setErrors({});
    };

    return (
        <form onSubmit={handleSubmit} className="form-container">
            <div className="form-group">
                <input
                    type="text"
                    name="firstName"
                    value={contact.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
            </div>
            <div className="form-group">
                <input
                    type="text"
                    name="lastName"
                    value={contact.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                />
                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
            </div>
            <div className="form-group">
                <input
                    type="text"
                    name="phone"
                    value={contact.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
            <div className="form-actions">
                <button type="submit">{editingContact ? 'Update' : 'Add'}</button>
                {editingContact && <button type="button" onClick={cancelEditing}>Cancel</button>}
            </div>
        </form>
    );
};

export default AddressForm;