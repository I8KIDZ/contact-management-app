import React, { useEffect, useState } from 'react';
import { Contact, ContactCategory } from '../types';

interface ContactFormProps {
  key?: string | number;
  initialContact?: Contact | null;
  onSubmit: (contact: Omit<Contact, 'id'>, existingId?: number) => void;
  onCancelEdit: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  category?: string;
}

const categories: ContactCategory[] = ['Work', 'Personal', 'Family'];

export const ContactForm: React.FC<ContactFormProps> = ({
  initialContact,
  onSubmit,
  onCancelEdit,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<ContactCategory | ''>('');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialContact) {
      setName(initialContact.name);
      setEmail(initialContact.email);
      setPhone(initialContact.phone);
      setCategory(initialContact.category);
      setErrors({});
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setCategory('');
      setErrors({});
    }
  }, [initialContact]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!/^[\d+\-\s()]{7,}$/.test(phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (!category) {
      newErrors.category = 'Category is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit(
      {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        category: category as ContactCategory,
      },
      initialContact?.id,
    );

    if (!initialContact) {
      setName('');
      setEmail('');
      setPhone('');
      setCategory('');
    }
  };

  const isEditing = Boolean(initialContact);

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEditing ? 'Edit Contact' : 'Add New Contact'}</h2>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter full name"
        />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email address"
        />
        {errors.email && <p className="error-text">{errors.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
        />
        {errors.phone && <p className="error-text">{errors.phone}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ContactCategory | '')}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.category && <p className="error-text">{errors.category}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save Changes' : 'Add Contact'}
        </button>
        {isEditing && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};


