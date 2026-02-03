import React, { useMemo, useState } from 'react';
import './App.css';
import { Contact, ContactCategory } from './types';
import { initialContacts } from './mockContacts';
import { ContactList } from './components/ContactList';
import { ContactForm } from './components/ContactForm';
import { ContactFilters } from './components/ContactFilters';

const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] =
    useState<ContactCategory | 'All'>('All');
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const handleAddOrUpdateContact = (
    baseContact: Omit<Contact, 'id'>,
    existingId?: number,
  ) => {
    if (existingId != null) {
      setContacts((prev) =>
        prev.map((c) => (c.id === existingId ? { ...c, ...baseContact } : c)),
      );
      setEditingContact(null);
    } else {
      setContacts((prev) => {
        const nextId =
          prev.length > 0 ? Math.max(...prev.map((c) => c.id)) + 1 : 1;
        return [...prev, { id: nextId, ...baseContact }];
      });
    }
  };

  const handleDeleteContact = (id: number) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (editingContact && editingContact.id === id) {
      setEditingContact(null);
    }
  };

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch = contact.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        categoryFilter === 'All' || contact.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [contacts, search, categoryFilter]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Contact Manager</h1>
        <p>Manage your contacts, filter by category, and search by name.</p>
      </header>

      <main className="app-main">
        <section className="left-panel">
          <ContactForm
            initialContact={editingContact}
            onSubmit={handleAddOrUpdateContact}
            onCancelEdit={() => setEditingContact(null)}
          />
        </section>

        <section className="right-panel">
          <ContactFilters
            search={search}
            categoryFilter={categoryFilter}
            onSearchChange={setSearch}
            onCategoryChange={setCategoryFilter}
          />
          <ContactList
            contacts={filteredContacts}
            onEdit={setEditingContact}
            onDelete={handleDeleteContact}
          />
        </section>
      </main>

      <footer className="app-footer">
      </footer>
    </div>
  );
};

export default App;
