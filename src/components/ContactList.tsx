import React from 'react';
import { Contact } from '../types';

interface ContactListProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: number) => void;
}

export const ContactList: React.FC<ContactListProps> = ({
  contacts,
  onEdit,
  onDelete,
}) => {
  if (contacts.length === 0) {
    return <p className="empty-state">No contacts found.</p>;
  }

  const handleDelete = (id: number, name: string) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete contact "${name}"?`,
    );
    if (confirmDelete) {
      onDelete(id);
    }
  };

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <div key={contact.id} className="contact-card">
          <div className="contact-main">
            <h3>{contact.name}</h3>
            <span className={`badge badge-${contact.category.toLowerCase()}`}>
              {contact.category}
            </span>
          </div>
          <p className="contact-detail">
            <strong>Email:</strong> {contact.email}
          </p>
          <p className="contact-detail">
            <strong>Phone:</strong> {contact.phone}
          </p>
          <div className="contact-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onEdit(contact)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => handleDelete(contact.id, contact.name)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};


